import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { I18nService, LANGUAGES, Lang, TPipe } from './lib/i18n';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive, TPipe],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  i18n = inject(I18nService);
  languages = LANGUAGES;

  onLangChange(e: Event) {
    this.i18n.setLang((e.target as HTMLSelectElement).value as Lang);
  }
}
