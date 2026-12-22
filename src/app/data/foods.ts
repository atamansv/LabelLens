import { FoodForm, Nutrients } from './thresholds';

/**
 * Well-known foods with *typical* nutrition values (per 100 g, or per 100 ml
 * for liquids). Values are representative averages of common products —
 * brands differ, so the app always reminds users to check the actual label.
 *
 * Names, notes and tips live in the i18n dictionaries (`tr.foods.items[id]`)
 * so the list is fully translated; only the numbers and shape live here.
 */
export type FoodCat =
  'sauces' | 'drinks' | 'bread' | 'snacks' | 'dairy' | 'fats' | 'pantry' | 'produce' | 'protein';

export interface Food {
  id: string;
  cat: FoodCat;
  form: FoodForm;
  n: Nutrients;
}

export const FOODS: Food[] = [
  {
    id: 'ketchup',
    cat: 'sauces',
    form: 'solid',
    n: { kcal: 80, sugar: 24, salt: 1.9, satFat: 0.3, fiber: 1 },
  },
  {
    id: 'orange-juice',
    cat: 'drinks',
    form: 'liquid',
    n: { kcal: 45, sugar: 10, salt: 0.02, satFat: 0, fiber: 0.2 },
  },
  {
    id: 'cola',
    cat: 'drinks',
    form: 'liquid',
    n: { kcal: 42, sugar: 10.6, salt: 0.05, satFat: 0, fiber: 0 },
  },
  {
    id: 'white-bread',
    cat: 'bread',
    form: 'solid',
    n: { kcal: 255, sugar: 4.5, salt: 1.1, satFat: 1.2, fiber: 2.5 },
  },
  {
    id: 'wholegrain-bread',
    cat: 'bread',
    form: 'solid',
    n: { kcal: 240, sugar: 3, salt: 1, satFat: 0.8, fiber: 7 },
  },
  {
    id: 'oat-bran',
    cat: 'bread',
    form: 'solid',
    n: { kcal: 340, sugar: 8, salt: 0.2, satFat: 1.2, fiber: 10 },
  },
  {
    id: 'potato-chips',
    cat: 'snacks',
    form: 'solid',
    n: { kcal: 530, sugar: 8, salt: 2.5, satFat: 7, fiber: 5 },
  },
  {
    id: 'milk-chocolate',
    cat: 'snacks',
    form: 'solid',
    n: { kcal: 540, sugar: 55, salt: 0.2, satFat: 26, fiber: 7 },
  },
  {
    id: 'dark-chocolate',
    cat: 'snacks',
    form: 'solid',
    n: { kcal: 520, sugar: 35, salt: 0.2, satFat: 15, fiber: 10 },
  },
  {
    id: 'ice-cream',
    cat: 'snacks',
    form: 'solid',
    n: { kcal: 205, sugar: 23, salt: 0.35, satFat: 9, fiber: 0.5 },
  },
  {
    id: 'protein-bar',
    cat: 'snacks',
    form: 'solid',
    n: { kcal: 400, sugar: 28, salt: 0.5, satFat: 8, fiber: 3 },
  },
  {
    id: 'plain-yogurt',
    cat: 'dairy',
    form: 'solid',
    n: { kcal: 95, sugar: 4.5, salt: 0.1, satFat: 2.8, fiber: 0 },
  },
  {
    id: 'greek-yogurt',
    cat: 'dairy',
    form: 'solid',
    n: { kcal: 105, sugar: 4, salt: 0.12, satFat: 1.7, fiber: 0 },
  },
  {
    id: 'eggs',
    cat: 'dairy',
    form: 'solid',
    n: { kcal: 155, sugar: 1.1, salt: 0.1, satFat: 2.7, fiber: 0 },
  },
  {
    id: 'butter',
    cat: 'fats',
    form: 'solid',
    n: { kcal: 730, sugar: 0.4, salt: 0.5, satFat: 51, fiber: 0 },
  },
  {
    id: 'olive-oil',
    cat: 'fats',
    form: 'solid',
    n: { kcal: 880, sugar: 0, salt: 0, satFat: 14, fiber: 0 },
  },
  {
    id: 'canned-soup',
    cat: 'pantry',
    form: 'solid',
    n: { kcal: 85, sugar: 2, salt: 2.2, satFat: 3.5, fiber: 2 },
  },
  {
    id: 'instant-noodles',
    cat: 'pantry',
    form: 'solid',
    n: { kcal: 410, sugar: 5, salt: 4.6, satFat: 12, fiber: 2 },
  },
  {
    id: 'honey',
    cat: 'pantry',
    form: 'solid',
    n: { kcal: 305, sugar: 82, salt: 0, satFat: 0, fiber: 0 },
  },
  {
    id: 'peanut-butter',
    cat: 'pantry',
    form: 'solid',
    n: { kcal: 590, sugar: 8, salt: 1.6, satFat: 6, fiber: 6 },
  },
  {
    id: 'hummus',
    cat: 'pantry',
    form: 'solid',
    n: { kcal: 255, sugar: 2, salt: 1.2, satFat: 1.5, fiber: 6 },
  },
  {
    id: 'apple',
    cat: 'produce',
    form: 'solid',
    n: { kcal: 52, sugar: 10, salt: 0, satFat: 0, fiber: 2.4 },
  },
  {
    id: 'banana',
    cat: 'produce',
    form: 'solid',
    n: { kcal: 89, sugar: 12, salt: 0, satFat: 0, fiber: 2.6 },
  },
  {
    id: 'tomato',
    cat: 'produce',
    form: 'solid',
    n: { kcal: 18, sugar: 2.6, salt: 0.05, satFat: 0, fiber: 1.2 },
  },
  {
    id: 'avocado',
    cat: 'produce',
    form: 'solid',
    n: { kcal: 160, sugar: 0.7, salt: 0, satFat: 2, fiber: 6.7 },
  },
  {
    id: 'broccoli',
    cat: 'produce',
    form: 'solid',
    n: { kcal: 34, sugar: 1.7, salt: 0.03, satFat: 0.1, fiber: 2.4 },
  },
  {
    id: 'chicken',
    cat: 'protein',
    form: 'solid',
    n: { kcal: 110, sugar: 0, salt: 0.1, satFat: 1.4, fiber: 0 },
  },
  {
    id: 'tuna',
    cat: 'protein',
    form: 'solid',
    n: { kcal: 116, sugar: 0, salt: 0.4, satFat: 0.3, fiber: 0 },
  },
  {
    id: 'lentils',
    cat: 'protein',
    form: 'solid',
    n: { kcal: 116, sugar: 1.8, salt: 0.06, satFat: 0.1, fiber: 7.9 },
  },
  {
    id: 'black-beans',
    cat: 'protein',
    form: 'solid',
    n: { kcal: 90, sugar: 0.3, salt: 0.05, satFat: 0.1, fiber: 8.7 },
  },
];
