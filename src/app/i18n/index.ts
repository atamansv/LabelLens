import type { Lang, Translations } from '../lib/i18n';
import { en } from './en';
import { uk } from './uk';
import { es } from './es';
import { fr } from './fr';
import { de } from './de';
import { pl } from './pl';

/** All bundled translations. Adding a language = new file + one line here. */
export const ALL: Record<Lang, Translations> = {
  en,
  uk,
  es,
  fr,
  de,
  pl,
};
