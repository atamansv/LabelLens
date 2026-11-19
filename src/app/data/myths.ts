/**
 * Nutrition myths and the evidence behind them.
 * The claim/fact text lives in the i18n dictionaries (`tr.myths.items[id]`)
 * so the cards are fully translated; only the id and verdict tag live here.
 */
export type MythTag = 'myth' | 'half';

export interface Myth {
  id: string;
  tag: MythTag;
}

export const MYTHS: Myth[] = [
  { id: 'carbs', tag: 'half' },
  { id: 'juice', tag: 'myth' },
  { id: 'fats', tag: 'myth' },
  { id: 'diet-drinks', tag: 'half' },
  { id: 'water', tag: 'myth' },
  { id: 'egg-cholesterol', tag: 'half' },
  { id: 'microwave', tag: 'myth' },
  { id: 'organic', tag: 'myth' },
  { id: 'detox', tag: 'myth' },
  { id: 'gluten', tag: 'myth' },
  { id: 'fasted-training', tag: 'myth' },
  { id: 'fruit-snacks', tag: 'half' },
];
