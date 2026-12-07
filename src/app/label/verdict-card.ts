import { Component, computed, inject, input } from '@angular/core';
import { NgClass } from '@angular/common';
import { Verdict } from '../lib/verdict';
import { I18nService } from '../lib/i18n';

/**
 * The verdict card shown under the scanner form once at least one nutrient
 * has a real value. All copy comes from the active language dictionary, so
 * the card re-renders automatically when the language changes.
 */
@Component({
  selector: 'app-verdict-card',
  imports: [NgClass],
  templateUrl: './verdict-card.html',
  styleUrl: './verdict-card.css',
})
export class VerdictCard {
  readonly verdict = input.required<Verdict>();
  readonly name = input('');
  readonly sourceKind = input<'local' | 'web' | null>(null);
  readonly sourceBrand = input<string | null>(null);
  readonly sourceUrl = input<string | null>(null);

  readonly i18n = inject(I18nService);
  /** Active translation dictionary; re-evaluates only on language change. */
  readonly tr = computed(() => this.i18n.translations());
}
