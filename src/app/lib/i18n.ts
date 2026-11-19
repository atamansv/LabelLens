import { Injectable, inject, signal, computed, effect, Pipe, PipeTransform } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { ALL } from '../i18n';

export type Lang = 'en' | 'uk' | 'es' | 'fr' | 'de' | 'pl';

export interface FoodContent {
  name: string;
  note: string;
  tip: string;
}

export interface MythContent {
  claim: string;
  fact: string;
}

/**
 * The complete set of user-facing strings for one language. Every language
 * dictionary implements this interface, so a missing key is a compile error.
 * Strings may contain `{var}` placeholders, rendered with `fill()`.
 */
export interface Translations {
  code: Lang;
  /** Native name of the language, shown in the language switcher. */
  label: string;
  /** BCP-47 tag, e.g. "uk-UA" — used for date formatting. */
  locale: string;

  nav: {
    docTitle: string;
    logoTag: string;
    scan: string;
    foods: string;
    myths: string;
    saved: string;
    footer: string;
  };

  scanner: {
    heroTitle: string;
    heroSub: string;
    namePlaceholder: string;
    solid: string;
    liquid: string;
    foodType: string; // aria-label for the solid/liquid group
    lblEnergy: string;
    lblSugar: string;
    lblSalt: string;
    lblSatFat: string;
    lblFiber: string;
    hint: string;
    btnSave: string;
    btnVerdict: string;
    btnReset: string; // aria-label for the ✕ button
    needName: string;
    savedOk: string;
    examplesIntro: string;
    searching: string;
    noMatches: string;
    offUnreachable: string;
    sourceLocal: string;
    sourceOff: string; // {brand} → " (Coca-Cola)" or ""
    sourceLink: string;
    tipsTitle: string;
  };

  verdict: {
    per100g: string;
    per100ml: string;
    unitKcal: string;
    unitG: string;
    lblEnergy: string;
    lblSugar: string;
    lblSalt: string;
    lblSatFat: string;
    lblFiber: string;
    /** Value strings: {v} number, {u} unit, {per} "per 100 g", {tsp} optional. */
    valEnergy: string;
    valSugar: string;
    valSalt: string;
    valFat: string;
    valFiber: string;
    tsp: string; // {v} teaspoons
    kcalGreen: string;
    kcalAmber: string;
    kcalRed: string;
    sugarGreen: string;
    sugarAmber: string;
    sugarRed: string;
    saltGreen: string;
    saltAmber: string;
    saltRed: string;
    fatGreen: string;
    fatAmber: string;
    fatRed: string;
    fiberGreen: string;
    fiberAmber: string;
    fiberRed: string;
    headGreen: string;
    headAmber: string;
    headRed: string;
    blurbGreen: string;
    blurbAmber: string;
    blurbRed: string; // {issues} {per}
    issueSugar: string; // {v}
    issueSalt: string; // {v}
    issueFat: string; // {v}
    issueEnergy: string; // {v}
    tipSugar: string;
    tipSalt: string;
    tipFat: string;
    tipFiber: string;
  };

  foods: {
    heroTitle: string;
    heroSub: string;
    searchPlaceholder: string;
    allCats: string;
    openScanner: string;
    noMatch: string;
    cats: {
      sauces: string;
      drinks: string;
      bread: string;
      snacks: string;
      dairy: string;
      fats: string;
      pantry: string;
      produce: string;
      protein: string;
    };
    /** Localized name/note/tip for every food id. */
    items: Record<string, FoodContent>;
  };

  myths: {
    heroTitle: string;
    heroSub: string;
    tagMyth: string;
    tagHalf: string;
    items: Record<string, MythContent>;
  };

  saved: {
    title: string;
    sub: string;
    export: string;
    savedOn: string; // {date}
    openScanner: string;
    deleteBtn: string;
    emptyText: string;
    emptyCta: string;
  };

  langSwitch: string; // aria-label for the language picker
}

/** Native language names, derived from the dictionaries. */
export const LANGUAGES: { code: Lang; label: string }[] = Object.values(ALL).map((t) => ({
  code: t.code,
  label: t.label,
}));

/** Replace `{name}` placeholders: fill("hi {name}", { name: 'x' }) → "hi x". */
export function fill(s: string, vars: Record<string, string | number>): string {
  return s.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
}

const STORAGE_KEY = 'label-lens:lang';

/**
 * Holds the active language and exposes translation lookups.
 * Built on signals: switching language is a single `set()` call that
 * triggers automatic change detection in zoneless mode — no manual
 * `ApplicationRef.tick()` needed.
 */
@Injectable({ providedIn: 'root' })
export class I18nService {
  /** Detect language synchronously so the signal is initialized with the saved choice */
  private static detectStatic(): Lang {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Lang | null;
      if (saved && ALL[saved]) return saved;
    } catch {
      // no storage
    }
    const nav = (navigator.language || 'en').toLowerCase();
    const match = LANGUAGES.find((l) => nav.startsWith(l.code));
    return match ? match.code : 'en';
  }

  /** The active language code. Read in templates/effects to create reactivity. */
  readonly lang = signal<Lang>(I18nService.detectStatic());

  /** The full translation dictionary for the active language. */
  readonly translations = computed(() => ALL[this.lang()]);

  /** BCP-47 locale tag derived from the active language. */
  readonly locale = computed(() => this.translations().locale);

  /**
   * Observable bridge for components that prefer RxJS subscriptions.
   * Emits the current language and then on every change.
   */
  readonly langChanges$ = toObservable(this.lang);

  constructor() {
    const l = this.lang();
    document.documentElement.lang = l;
    document.title = ALL[l].nav.docTitle;
    // Keep document in sync when language changes
    effect(() => {
      const lang = this.lang();
      document.documentElement.lang = lang;
      document.title = ALL[lang].nav.docTitle;
    });
  }

  setLang(l: Lang) {
    if (!ALL[l] || l === this.lang()) return;
    this.lang.set(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {
      // ignore persistence failures
    }
    // DOM updates are handled by the effect in the constructor
  }

  /** Dot-path lookup with English fallback: t('scanner.hint', { ... }). */
  t(key: string, vars?: Record<string, string | number>): string {
    // Reading lang() here creates a signal dependency when called from
    // a template (via TPipe) or from a computed/effect context.
    const lang = this.lang();
    const resolve = (tr: Translations): string | null => {
      let node: unknown = tr;
      for (const part of key.split('.')) {
        if (node !== null && typeof node === 'object') {
          node = (node as Record<string, unknown>)[part];
        } else {
          return null;
        }
      }
      return typeof node === 'string' ? node : null;
    };
    const s = resolve(ALL[lang]) ?? resolve(ALL.en) ?? key;
    return vars ? fill(s, vars) : s;
  }
}

/**
 * `{{ 'scanner.hint' | t }}` — non-pure so the templates re-evaluate when
 * the language signal changes. The `t()` method reads `this.lang()` internally,
 * which registers a signal dependency in the template view. In zoneless mode,
 * the view re-renders automatically when the language changes.
 */
@Pipe({ name: 't', pure: false })
export class TPipe implements PipeTransform {
  private i18n = inject(I18nService);

  transform(key: string, vars?: Record<string, string | number>): string {
    return this.i18n.t(key, vars);
  }
}
