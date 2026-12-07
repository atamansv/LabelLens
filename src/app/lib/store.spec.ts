import { loadSaved, saveLabel, removeLabel } from './store';
import type { SavedLabel } from './store';

/**
 * In-memory localStorage stand-in. The unit-test environment does not
 * guarantee a real Storage implementation, so the specs stub the global
 * with a fake and let the module under test run unmodified.
 */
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

function entry(overrides: Partial<SavedLabel> = {}): SavedLabel {
  return {
    id: '1',
    name: 'Cola',
    form: 'liquid',
    n: { kcal: 100, sugar: 10, salt: 0.3, satFat: 0.1, fiber: 0 },
    savedAt: 1_700_000_000_000,
    ...overrides,
  };
}

describe('store (saved labels)', () => {
  beforeEach(() => {
    vi.stubGlobal('localStorage', memoryStorage());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('returns an empty list when nothing was saved', () => {
    expect(loadSaved()).toEqual([]);
  });

  it('survives corrupted storage and returns an empty list', () => {
    localStorage.setItem('label-lens:saved', '{not json');
    expect(loadSaved()).toEqual([]);
  });

  it('roundtrips a saved label through storage', () => {
    const result = saveLabel(entry());
    expect(result).toHaveLength(1);
    const loaded = loadSaved();
    expect(loaded).toHaveLength(1);
    expect(loaded[0].name).toBe('Cola');
    expect(loaded[0].form).toBe('liquid');
  });

  it('replaces an existing entry with the same name and form', () => {
    saveLabel(entry({ id: '1', savedAt: 1_700_000_000_000 }));
    saveLabel(entry({ id: '2', savedAt: 1_700_000_000_001 }));
    const list = loadSaved();
    expect(list).toHaveLength(1);
    expect(list[0].id).toBe('2');
  });

  it('keeps separate entries that share a name but differ by form', () => {
    saveLabel(entry({ id: '1', form: 'liquid' }));
    saveLabel(entry({ id: '2', form: 'solid' }));
    expect(loadSaved()).toHaveLength(2);
  });

  it('lists the newest save first', () => {
    saveLabel(entry({ id: 'a', name: 'Older' }));
    saveLabel(entry({ id: 'b', name: 'Newer' }));
    expect(loadSaved().map((x) => x.name)).toEqual(['Newer', 'Older']);
  });

  it('removes a label by id and persists the removal', () => {
    saveLabel(entry({ id: 'a' }));
    saveLabel(entry({ id: 'b', name: 'Sprinkles', form: 'solid' }));
    const list = removeLabel('a');
    expect(list.map((x) => x.id)).toEqual(['b']);
    expect(loadSaved().map((x) => x.id)).toEqual(['b']);
  });

  it('ignores removal of an unknown id', () => {
    saveLabel(entry({ id: 'a' }));
    expect(removeLabel('nope')).toHaveLength(1);
  });
});
