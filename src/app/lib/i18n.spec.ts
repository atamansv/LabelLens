import { TestBed } from '@angular/core/testing';
import { I18nService, fill, LANGUAGES } from './i18n';

/** In-memory localStorage stand-in (the test env may not expose a real one). */
function memoryStorage() {
  const map = new Map<string, string>();
  return {
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => void map.set(k, String(v)),
    removeItem: (k: string) => void map.delete(k),
    clear: () => map.clear(),
    key: (i: number) => [...map.keys()][i] ?? null,
    get length() {
      return map.size;
    },
  };
}

describe('fill()', () => {
  it('replaces {var} placeholders', () => {
    expect(fill('Hi {name}, you have {n} new messages', { name: 'Ada', n: 3 })).toBe(
      'Hi Ada, you have 3 new messages',
    );
  });

  it('leaves unknown placeholders untouched', () => {
    expect(fill('Hi {name}', {})).toBe('Hi {name}');
  });

  it('replaces repeated placeholders', () => {
    expect(fill('{a}-{a}', { a: 'x' })).toBe('x-x');
  });

  it('does not touch braces that are not placeholders', () => {
    expect(fill('Cost: 5{unit}', { other: 'x' })).toBe('Cost: 5{unit}');
  });
});

describe('I18nService', () => {
  beforeEach(() => {
    vi.stubGlobal('localStorage', memoryStorage());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  function svc() {
    return TestBed.inject(I18nService);
  }

  it('starts in the language persisted in storage', () => {
    localStorage.setItem('label-lens:lang', 'uk');
    expect(svc().lang()).toBe('uk');
    expect(svc().translations().code).toBe('uk');
  });

  it('falls back to the browser language when nothing is stored', () => {
    vi.stubGlobal('navigator', { language: 'de-DE' });
    expect(svc().lang()).toBe('de');
  });

  it('falls back to English when the browser language is not bundled', () => {
    vi.stubGlobal('navigator', { language: 'pt-BR' });
    expect(svc().lang()).toBe('en');
  });

  it('ignores a stored value that is not a bundled language', () => {
    localStorage.setItem('label-lens:lang', 'xx');
    vi.stubGlobal('navigator', { language: 'en' });
    expect(svc().lang()).toBe('en');
  });

  it('setLang switches the dictionary and persists the choice', () => {
    const i = svc();
    i.setLang('es');
    expect(i.lang()).toBe('es');
    expect(i.translations().code).toBe('es');
    expect(i.locale()).toBe(i.translations().locale);
    expect(localStorage.getItem('label-lens:lang')).toBe('es');
  });

  it('setLang ignores unknown languages and keeps the current one', () => {
    const i = svc();
    i.setLang('es');
    expect(i.lang()).toBe('es');
    i.setLang('xx' as never);
    expect(i.lang()).toBe('es');
  });

  it('exposes every bundled language in the switcher', () => {
    expect(LANGUAGES.map((l) => l.code)).toEqual(['en', 'uk', 'es', 'fr', 'de', 'pl']);
    expect(LANGUAGES.every((l) => l.label.length > 0)).toBe(true);
  });

  it('fills templates through the service helper', () => {
    expect(svc().fill('Saved on {date}', { date: 'today' })).toBe('Saved on today');
  });
});
