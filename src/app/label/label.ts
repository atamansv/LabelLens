import { Component, inject, signal, computed, effect, OnDestroy } from '@angular/core';
import { NgClass } from '@angular/common';
import { debounceTime, distinctUntilChanged, Subject, Subscription } from 'rxjs';
import { Food, FOODS, FoodCat } from '../data/foods';
import { FoodForm, Nutrients } from '../data/thresholds';
import { buildVerdict, Verdict } from '../lib/verdict';
import { ScannerBus } from '../lib/scanner';
import { NutritionApi } from '../lib/nutrition-api';
import { saveLabel } from '../lib/store';
import { I18nService } from '../lib/i18n';

export interface Suggestion {
  key: string;
  label: string;
  sub?: string;
  icon: 'local' | 'web';
  name: string;
  foodId?: string;
  cat?: FoodCat;
  form: FoodForm;
  n: Nutrients;
  url?: string;
}

@Component({
  selector: 'app-label',
  imports: [NgClass],
  templateUrl: './label.html',
  styleUrl: './label.css',
})
export class Label implements OnDestroy {
  i18n = inject(I18nService);
  private bus = inject(ScannerBus);
  private api = inject(NutritionApi);

  /** Active translation dictionary; re-evaluates only on language change. */
  readonly tr = computed(() => this.i18n.translations());

  // ——— reactive form state (signals) ———

  readonly name = signal('');
  readonly form = signal<FoodForm>('solid');
  readonly kcal = signal(0);
  readonly sugar = signal(0);
  readonly salt = signal(0);
  readonly satFat = signal(0);
  readonly fiber = signal(0);

  // ——— derived: verdict is computed from inputs + language ———

  readonly verdict = computed<Verdict | null>(() => {
    const kcal = this.num(this.kcal());
    const sugar = this.num(this.sugar());
    const salt = this.num(this.salt());
    const satFat = this.num(this.satFat());
    const fiber = this.num(this.fiber());
    // Only show verdict once the user enters at least one value
    if (kcal === 0 && sugar === 0 && salt === 0 && satFat === 0 && fiber === 0) return null;
    return buildVerdict(
      { kcal, sugar, salt, satFat, fiber },
      this.form(),
      this.i18n.translations(),
    );
  });

  // ——— UI state ———

  readonly savedMsgKey = signal<'needName' | 'savedOk' | null>(null);
  readonly sourceKind = signal<'local' | 'web' | null>(null);
  readonly sourceBrand = signal<string | null>(null);
  readonly sourceUrl = signal<string | null>(null);

  // ——— autocomplete ———

  readonly suggestions = signal<Suggestion[]>([]);
  readonly activeIdx = signal(-1);
  readonly loadingSearch = signal(false);
  readonly searchState = signal<'idle' | 'searching' | 'empty' | 'error'>('idle');

  /** Set when the current values came from a built-in food. */
  readonly foodId = signal<string | null>(null);

  // ——— static examples ———

  examples: Food[] = ['ketchup', 'orange-juice', 'cola', 'milk-chocolate']
    .map((id) => FOODS.find((f) => f.id === id))
    .filter((f): f is Food => Boolean(f));

  // ——— search pipeline (RxJS for debounce — classic use case) ———

  private nameChanges = new Subject<string>();
  private remoteSub: Subscription | null = null;
  private searchSub: Subscription | null = null;
  private busSub: Subscription | null = null;
  private hideTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    // ——— ScannerBus: apply pending prefill on init, then listen for new ones ———
    if (this.bus.last) {
      this.apply(this.bus.last.name, this.bus.last.form, this.bus.last.n, this.bus.last.foodId);
    }
    this.busSub = this.bus.changes$().subscribe((p) => this.apply(p.name, p.form, p.n, p.foodId));

    // ——— Language re-localization (signal-based, auto-cleaned on destroy) ———
    effect(() => {
      this.i18n.lang();
      this.relocalize();
    });

    // ——— Search: debounced name input → suggestions ———
    this.searchSub = this.nameChanges
      .pipe(debounceTime(300), distinctUntilChanged())
      .subscribe((q) => this.updateSuggestions(q));
  }

  ngOnDestroy() {
    this.busSub?.unsubscribe();
    this.searchSub?.unsubscribe();
    this.remoteSub?.unsubscribe();
    if (this.hideTimer) clearTimeout(this.hideTimer);
  }

  // ——— name input handler ———

  onNameInput(e: Event) {
    const v = (e.target as HTMLInputElement).value;
    this.name.set(v);
    this.foodId.set(null); // user is typing their own name
    this.nameChanges.next(v);
  }

  onNameFocus() {
    if (this.hideTimer) {
      clearTimeout(this.hideTimer);
      this.hideTimer = null;
    }
    if (
      this.name().trim().length >= 2 &&
      this.suggestions().length === 0 &&
      this.searchState() === 'idle'
    ) {
      this.updateSuggestions(this.name());
    }
  }

  onNameBlur() {
    if (this.hideTimer) clearTimeout(this.hideTimer);
    this.hideTimer = setTimeout(() => {
      this.suggestions.set([]);
      this.activeIdx.set(-1);
      this.loadingSearch.set(false);
      this.searchState.set('idle');
    }, 120);
  }

  onNameKeydown(e: KeyboardEvent) {
    const sugs = this.suggestions();
    if (sugs.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      this.activeIdx.set(Math.min(this.activeIdx() + 1, sugs.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      this.activeIdx.set(Math.max(this.activeIdx() - 1, 0));
    } else if (e.key === 'Enter') {
      if (this.activeIdx() >= 0) {
        e.preventDefault();
        this.select(sugs[this.activeIdx()]);
      }
    } else if (e.key === 'Escape') {
      this.suggestions.set([]);
      this.activeIdx.set(-1);
      this.loadingSearch.set(false);
      this.searchState.set('idle');
    }
  }

  // ——— number input handlers ———

  onNumInput(e: Event, setter: (v: number) => void) {
    const v = (e.target as HTMLInputElement).valueAsNumber;
    setter(Number.isFinite(v) && v >= 0 ? v : 0);
  }

  onFormChange(e: Event) {
    this.form.set((e.target as HTMLSelectElement).value as FoodForm);
  }

  // ——— prefill / food selection ———

  apply(name: string, form: FoodForm, n: Nutrients, foodId?: string) {
    this.name.set(name);
    this.form.set(form);
    this.kcal.set(n.kcal);
    this.sugar.set(n.sugar);
    this.salt.set(n.salt);
    this.satFat.set(n.satFat);
    this.fiber.set(n.fiber ?? 0);
    this.foodId.set(foodId ?? null);
    this.sourceKind.set(foodId ? 'local' : null);
    this.sourceBrand.set(null);
    this.sourceUrl.set(null);
    this.suggestions.set([]);
    this.activeIdx.set(-1);
    this.savedMsgKey.set(null);
  }

  applyFood(f: Food) {
    this.apply(this.i18n.translations().foods.items[f.id].name, f.form, f.n, f.id);
  }

  select(s: Suggestion) {
    this.name.set(s.name);
    this.form.set(s.form);
    this.kcal.set(s.n.kcal);
    this.sugar.set(s.n.sugar);
    this.salt.set(s.n.salt);
    this.satFat.set(s.n.satFat);
    this.fiber.set(s.n.fiber ?? 0);
    this.foodId.set(s.foodId ?? null);
    this.sourceKind.set(s.icon === 'web' ? 'web' : 'local');
    this.sourceBrand.set(s.icon === 'web' ? (s.sub ?? null) : null);
    this.sourceUrl.set(s.url ?? null);
    this.suggestions.set([]);
    this.activeIdx.set(-1);
    this.loadingSearch.set(false);
    this.searchState.set('idle');
    this.savedMsgKey.set(null);
  }

  // ——— actions ———

  reset() {
    this.name.set('');
    this.form.set('solid');
    this.kcal.set(0);
    this.sugar.set(0);
    this.salt.set(0);
    this.satFat.set(0);
    this.fiber.set(0);
    this.savedMsgKey.set(null);
    this.sourceKind.set(null);
    this.sourceBrand.set(null);
    this.sourceUrl.set(null);
    this.foodId.set(null);
    this.suggestions.set([]);
    this.activeIdx.set(-1);
    this.loadingSearch.set(false);
    this.searchState.set('idle');
    this.bus.clear();
  }

  save() {
    const verdict = this.verdict();
    if (!verdict) return;
    const name = this.name().trim();
    if (!name) {
      this.savedMsgKey.set('needName');
      return;
    }
    saveLabel({
      id: `${Date.now()}`,
      name,
      form: this.form(),
      n: this.currentNutrients(),
      savedAt: Date.now(),
    });
    this.savedMsgKey.set('savedOk');
  }

  // ——— i18n helper ———

  /** Localized name for a built-in food (fallback: the id). */
  nameOf(id: string): string {
    return this.i18n.translations().foods.items[id]?.name ?? id;
  }

  // ——— private helpers ———

  private currentNutrients(): Nutrients {
    return {
      kcal: this.num(this.kcal()),
      sugar: this.num(this.sugar()),
      salt: this.num(this.salt()),
      satFat: this.num(this.satFat()),
      fiber: this.num(this.fiber()),
    };
  }

  /** Re-derive language-dependent text after a language switch. */
  private relocalize() {
    const tr = this.i18n.translations();
    const foodId = this.foodId();
    if (foodId && tr.foods.items[foodId]) {
      this.name.set(tr.foods.items[foodId].name);
    }
    const sugs = this.suggestions();
    if (sugs.length > 0) {
      this.suggestions.set(
        sugs.map((s) =>
          s.icon === 'local' && s.foodId
            ? {
                ...s,
                label: tr.foods.items[s.foodId]?.name ?? s.label,
                sub: s.cat ? tr.foods.cats[s.cat] : s.sub,
              }
            : s,
        ),
      );
    }
  }

  /** Normalizes values that may come from number inputs as strings. */
  private num(v: unknown): number {
    const n = typeof v === 'number' ? v : parseFloat(String(v));
    return Number.isFinite(n) ? Math.max(0, n) : 0;
  }

  private updateSuggestions(raw: string) {
    const q = raw.trim();
    this.remoteSub?.unsubscribe();
    if (q.length < 2) {
      this.suggestions.set([]);
      this.activeIdx.set(-1);
      this.loadingSearch.set(false);
      this.searchState.set('idle');
      return;
    }

    const tr = this.i18n.translations();
    const locals: Suggestion[] = FOODS.filter((f) =>
      tr.foods.items[f.id].name.toLowerCase().includes(q.toLowerCase()),
    )
      .slice(0, 4)
      .map((f) => ({
        key: `local-${f.id}`,
        label: tr.foods.items[f.id].name,
        sub: tr.foods.cats[f.cat],
        icon: 'local' as const,
        name: tr.foods.items[f.id].name,
        foodId: f.id,
        cat: f.cat,
        form: f.form,
        n: f.n,
      }));

    this.suggestions.set(locals);
    this.activeIdx.set(locals.length > 0 ? 0 : -1);
    this.loadingSearch.set(true);
    this.searchState.set('searching');

    this.remoteSub = this.api.search(q).subscribe({
      next: (hits) => {
        const current = this.suggestions();
        const existing = new Set(current.map((s) => s.label.toLowerCase()));
        const merged: Suggestion[] = [
          ...current,
          ...hits
            .map((h) => ({
              key: `web-${h.code}`,
              label: h.name,
              sub: h.brands,
              icon: 'web' as const,
              name: h.name,
              form: h.form,
              n: h.n,
              url: h.url,
            }))
            .filter((s) => !existing.has(s.label.toLowerCase())),
        ];
        this.suggestions.set(merged.slice(0, 8));
        this.activeIdx.set(
          this.suggestions().length > 0
            ? Math.min(Math.max(this.activeIdx(), 0), this.suggestions().length - 1)
            : -1,
        );
        this.loadingSearch.set(false);
        this.searchState.set(this.suggestions().length > 0 ? 'idle' : 'empty');
      },
      error: () => {
        this.loadingSearch.set(false);
        this.searchState.set(this.suggestions().length > 0 ? 'idle' : 'error');
      },
    });
  }
}
