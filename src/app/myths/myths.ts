import { Component, computed, inject } from '@angular/core';
import { NgClass } from '@angular/common';
import { MYTHS, Myth } from '../data/myths';
import { I18nService } from '../lib/i18n';

@Component({
  selector: 'app-myths',
  imports: [NgClass],
  templateUrl: './myths.html',
  styleUrl: './myths.css',
})
export class Myths {
  i18n = inject(I18nService);
  /** Active translation dictionary; re-evaluates only on language change. */
  readonly tr = computed(() => this.i18n.translations());
  protected readonly myths = MYTHS;

  claimOf(m: Myth): string {
    return this.i18n.translations().myths.items[m.id]?.claim ?? m.id;
  }

  factOf(m: Myth): string {
    return this.i18n.translations().myths.items[m.id]?.fact ?? '';
  }
}
