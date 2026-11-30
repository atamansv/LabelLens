import { Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { I18nService, LANGUAGES, Lang } from './lib/i18n';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  i18n = inject(I18nService);
  /** Active translation dictionary; re-evaluates only on language change. */
  readonly tr = computed(() => this.i18n.translations());
  languages = LANGUAGES;

  onLangChange(e: Event) {
    this.i18n.setLang((e.target as HTMLSelectElement).value as Lang);
  }
}
