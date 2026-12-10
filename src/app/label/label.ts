import { Component, DestroyRef, inject, signal, computed, effect, untracked } from '@angular/core';
import { FormField, form } from '@angular/forms/signals';
import { VerdictCard } from './verdict-card';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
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

/**
 * Scanner form model. Nutrient fields are `number | null`: an empty input is
 * `null` (distinct from a real `0`), which the verdict treats as "no value".
 * `form` lives in the model (the verdict + save need it) but is edited by the
 * segmented buttons, not a `formField` binding.
 */
export interface ScannerModel {
  name: string;
  form: FoodForm;
  kcal: number | null;
  sugar: number | null;
  salt: number | null;
  satFat: number | null;
  fiber: number | null;
}

const INITIAL_MODEL: ScannerModel = {
  name: '',
  form: 'solid',
  kcal: 0,
  sugar: 0,
  salt: 0,
  satFat: 0,
  fiber: 0,
};

@Component({
  selector: 'app-label',
  imports: [VerdictCard, FormField],
  templateUrl: './label.html',
  styleUrl: './label.css',
})
export class Label {
  i18n = inject(I18nService);
  private bus = inject(ScannerBus);
  private api = inject(NutritionApi);
  private destroyRef = inject(DestroyRef);

  /** Active translation dictionary; re-evaluates only on language change. */
  readonly tr = computed(() => this.i18n.translations());

  // ——— form state: one model signal wrapped in a Signal Forms field tree ———

  readonly model = signal<ScannerModel>({ ...INITIAL_MODEL });
  readonly tree = form(this.model);

  // ——— derived: verdict is computed from the model + language ———

  readonly verdict = computed<Verdict | null>(() => {
    const m = this.model();
    // Only show a verdict once at least one nutrient has a real (non-zero) value.
    if (
      !this.hasValue(m.kcal) &&
      !this.hasValue(m.sugar) &&
      !this.hasValue(m.salt) &&
      !this.hasValue(m.satFat) &&
      !this.hasValue(m.fiber)
    ) {
      return null;
    }
    return buildVerdict(
      {
        kcal: this.num(m.kcal),
        sugar: this.num(m.sugar),
        salt: this.num(m.salt),
        satFat: this.num(m.satFat),
        fiber: this.num(m.fiber),
      },
      m.form,
      this.tr(),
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

  /** Id of the highlighted suggestion, so screen readers announce it via
   *  aria-activedescendant while the user arrows through the list. */
  readonly activeDescendant = computed(() =>
    this.activeIdx() >= 0 ? `sc-sug-${this.activeIdx()}` : null,
  );

  /** Set when the current values came from a built-in food. */
  readonly foodId = signal<string | null>(null);

  // ——— static examples ———

  examples: Food[] = ['ketchup', 'orange-juice', 'cola', 'milk-chocolate']
    .map((id) => FOODS.find((f) => f.id === id))
    .filter((f): f is Food => Boolean(f));

  // ——— search pipeline (RxJS for debounce — classic use case) ———

  private nameChanges = new Subject<string>();
  /** In-flight lookup; replaced (cancelled) whenever a newer query starts. */
  private remoteSub: Subscription | null = null;
  private hideTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    // ——— ScannerBus: apply pending prefill on init, then react to new ones ———
    const pending = this.bus.request();
    if (pending) {
      this.apply(pending.name, pending.form, pending.n, pending.foodId);
    }
    // The effect re-runs whenever a new prefill is sent, and is torn down
    // automatically with the component (it lives in the component's context).
    effect(() => {
      const p = this.bus.request();
      if (p) this.apply(p.name, p.form, p.n, p.foodId);
    });

    // ——— Language re-localization (signal-based, auto-cleaned on destroy) ———
    effect(() => {
      this.i18n.lang();
      untracked(() => {
        this.relocalize();
      });
    });

    // ——— Search: debounced name input → suggestions ———
    this.nameChanges
      .pipe(debounceTime(1000), distinctUntilChanged(), takeUntilDestroyed(this.destroyRef))
      .subscribe((q) => this.updateSuggestions(q));

    this.destroyRef.onDestroy(() => {
      if (this.hideTimer) clearTimeout(this.hideTimer);
    });
  }

  // ——— form field writers ———

  /** Segmented solid/liquid control. */
  setForm(f: FoodForm) {
    this.model.update((m) => ({ ...m, form: f }));
  }

  // ——— name input handlers (value itself is bound via `formField`) ———

  onNameInput(e: Event) {
    const v = (e.target as HTMLInputElement).value;
    this.foodId.set(null); // user is typing their own name
    this.nameChanges.next(v);
  }

  onNameFocus() {
    if (this.hideTimer) {
      clearTimeout(this.hideTimer);
      this.hideTimer = null;
    }
    const name = this.model().name;
    if (
      name.trim().length >= 2 &&
      this.suggestions().length === 0 &&
      this.searchState() === 'idle'
    ) {
      this.updateSuggestions(name);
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

  // ——— prefill / food selection ———

  apply(name: string, form: FoodForm, n: Nutrients, foodId?: string) {
    this.model.set({
      name,
      form,
      kcal: n.kcal,
      sugar: n.sugar,
      salt: n.salt,
      satFat: n.satFat,
      fiber: n.fiber ?? 0,
    });
    this.foodId.set(foodId ?? null);
    this.sourceKind.set(foodId ? 'local' : null);
    this.sourceBrand.set(null);
    this.sourceUrl.set(null);
    this.suggestions.set([]);
    this.activeIdx.set(-1);
    this.savedMsgKey.set(null);
  }

  applyFood(f: Food) {
    this.apply(this.tr().foods.items[f.id].name, f.form, f.n, f.id);
  }

  select(s: Suggestion) {
    this.model.set({
      name: s.name,
      form: s.form,
      kcal: s.n.kcal,
      sugar: s.n.sugar,
      salt: s.n.salt,
      satFat: s.n.satFat,
      fiber: s.n.fiber ?? 0,
    });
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
    this.model.set({ ...INITIAL_MODEL });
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
    if (!this.verdict()) return;
    const m = this.model();
    const name = m.name.trim();
    if (!name) {
      this.savedMsgKey.set('needName');
      return;
    }
    saveLabel({
      id: `${Date.now()}`,
      name,
      form: m.form,
      n: this.currentNutrients(),
      savedAt: Date.now(),
    });
    this.savedMsgKey.set('savedOk');
  }

  // ——— i18n helper ———

  /** Localized name for a built-in food (fallback: the id). */
  nameOf(id: string): string {
    return this.tr().foods.items[id]?.name ?? id;
  }

  // ——— private helpers ———

  private currentNutrients(): Nutrients {
    const m = this.model();
    return {
      kcal: this.num(m.kcal),
      sugar: this.num(m.sugar),
      salt: this.num(m.salt),
      satFat: this.num(m.satFat),
      fiber: this.num(m.fiber),
    };
  }

  /** A nutrient counts as "entered" only if it is a real, non-zero value. */
  private hasValue(v: number | null): boolean {
    return (v ?? 0) !== 0;
  }

  /** Re-derive language-dependent text after a language switch. */
  private relocalize() {
    const tr = this.tr();
    const foodId = this.foodId();
    const item = foodId ? tr.foods.items[foodId] : undefined;
    // Only rewrite the name when it still matches the built-in food's old label.
    if (item && this.model().name !== item.name) {
      this.model.update((m) => ({ ...m, name: item.name }));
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

  /** Normalizes a nullable nutrient to a clamped, finite number. */
  private num(v: number | null): number {
    return v != null && Number.isFinite(v) ? Math.max(0, v) : 0;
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

    const tr = this.tr();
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

    this.remoteSub = this.api
      .search(q)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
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
