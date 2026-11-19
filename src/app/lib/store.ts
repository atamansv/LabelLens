import { FoodForm, Nutrients } from '../data/thresholds';

export interface SavedLabel {
  id: string;
  name: string;
  form: FoodForm;
  n: Nutrients;
  savedAt: number;
}

const KEY = 'label-lens:saved';

export function loadSaved(): SavedLabel[] {
  try {
    const raw = localStorage.getItem(KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

function persist(list: SavedLabel[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    // Storage full or unavailable — the in-memory state still works.
  }
}

export function saveLabel(entry: SavedLabel): SavedLabel[] {
  const list = loadSaved().filter((x) => !(x.name === entry.name && x.form === entry.form));
  list.unshift(entry);
  persist(list);
  return list;
}

export function removeLabel(id: string): SavedLabel[] {
  const list = loadSaved().filter((x) => x.id !== id);
  persist(list);
  return list;
}
