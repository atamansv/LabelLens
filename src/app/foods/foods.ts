import { Component, inject, signal, computed } from '@angular/core';
import { NgClass } from '@angular/common';
import { Router } from '@angular/router';
import { Food, FOODS, FoodCat } from '../data/foods';
import { buildVerdict, Verdict } from '../lib/verdict';
import { ScannerBus } from '../lib/scanner';
import { I18nService } from '../lib/i18n';

type CatFilter = FoodCat | 'all';

@Component({
  selector: 'app-foods',
  imports: [NgClass],
  templateUrl: './foods.html',
  styleUrl: './foods.css',
})
export class Foods {
  i18n = inject(I18nService);
  private bus = inject(ScannerBus);
  private router = inject(Router);

  /** Active translation dictionary; re-evaluates only on language change. */
  readonly tr = computed(() => this.i18n.translations());

  // ——— reactive filter state ———

  readonly q = signal('');
  readonly cat = signal<CatFilter>('all');

  cats: CatFilter[] = ['all', ...Array.from(new Set(FOODS.map((f) => f.cat)))];

  // ——— derived: verdicts rebuild when language changes ———

  readonly verdicts = computed(() => {
    const tr = this.i18n.translations();
    return new Map(FOODS.map((f) => [f.id, buildVerdict(f.n, f.form, tr)] as [string, Verdict]));
  });

  // ——— derived: filtered list ———

  readonly list = computed(() => {
    const q = this.q().trim().toLowerCase();
    const cat = this.cat();
    return FOODS.filter(
      (f) =>
        (cat === 'all' || f.cat === cat) && (q === '' || this.nameOf(f).toLowerCase().includes(q)),
    );
  });

  constructor() {
    // The `verdicts` computed reads `i18n.translations()` (which depends on `lang`),
    // so it automatically re-evaluates on language change. No effect needed.
  }

  onSearchInput(e: Event) {
    this.q.set((e.target as HTMLInputElement).value);
  }

  onCatChange(e: Event) {
    this.cat.set((e.target as HTMLSelectElement).value as CatFilter);
  }

  catOf(c: CatFilter): string {
    return c === 'all'
      ? this.i18n.translations().foods.allCats
      : this.i18n.translations().foods.cats[c];
  }

  nameOf(f: Food): string {
    return this.i18n.translations().foods.items[f.id]?.name ?? f.id;
  }

  noteOf(f: Food): string {
    return this.i18n.translations().foods.items[f.id]?.note ?? '';
  }

  tipOf(f: Food): string {
    return this.i18n.translations().foods.items[f.id]?.tip ?? '';
  }

  send(f: Food) {
    this.bus.send({ name: this.nameOf(f), form: f.form, n: f.n, foodId: f.id });
    this.router.navigateByUrl('scan');
  }
}
