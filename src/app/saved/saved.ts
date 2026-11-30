import { Component, inject, signal, computed } from '@angular/core';
import { NgClass } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { SavedLabel, loadSaved, removeLabel } from '../lib/store';
import { buildVerdict, Verdict } from '../lib/verdict';
import { ScannerBus } from '../lib/scanner';
import { I18nService } from '../lib/i18n';

@Component({
  selector: 'app-saved',
  imports: [NgClass, RouterLink],
  templateUrl: './saved.html',
  styleUrl: './saved.css',
})
export class Saved {
  i18n = inject(I18nService);
  private bus = inject(ScannerBus);
  private router = inject(Router);

  /** Active translation dictionary; re-evaluates only on language change. */
  readonly tr = computed(() => this.i18n.translations());

  /** Saved labels from localStorage. Changes on add/remove. */
  readonly items = signal<SavedLabel[]>(loadSaved());

  /** Language-dependent: verdict text per saved label. */
  readonly verdicts = computed(() => {
    const tr = this.i18n.translations();
    return new Map(
      this.items().map((x) => [x.id, buildVerdict(x.n, x.form, tr)] as [string, Verdict]),
    );
  });

  /** Language-dependent: formatted save date per label. */
  readonly dates = computed(() => {
    const fmt = new Intl.DateTimeFormat(this.i18n.locale(), {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
    return new Map(
      this.items().map((x) => [x.id, fmt.format(new Date(x.savedAt))] as [string, string]),
    );
  });

  dateOf(x: SavedLabel): string {
    return this.dates().get(x.id) ?? '';
  }

  remove(id: string) {
    removeLabel(id);
    this.items.set(loadSaved());
  }

  open(x: SavedLabel) {
    this.bus.send({ name: x.name, form: x.form, n: x.n });
    this.router.navigateByUrl('scan');
  }

  exportJson() {
    const blob = new Blob([JSON.stringify(this.items(), null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'label-lens-saved.json';
    a.click();
    URL.revokeObjectURL(url);
  }
}
