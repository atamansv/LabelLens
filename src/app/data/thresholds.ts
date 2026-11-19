/**
 * Nutrient bands based on the EU nutrient profiling model
 * (kJ converted to kcal, rounded), with separate bands for solids and liquids.
 */
export type FoodForm = 'solid' | 'liquid';

export interface Nutrients {
  /** Energy in kcal per 100 g (or 100 ml for liquids). */
  kcal: number;
  /** Grams per 100 g / 100 ml. */
  sugar: number;
  salt: number;
  satFat: number;
  fiber?: number;
}

export type Light = 'green' | 'amber' | 'red';

export interface Bands {
  kcal: { low: number; high: number };
  sugar: { low: number; high: number };
  salt: { low: number; high: number };
  satFat: { low: number; high: number };
  fiber: { low: number; high: number };
}

export const THRESHOLDS: Record<FoodForm, Bands> = {
  solid: {
    kcal: { low: 203, high: 399 }, // ~850 / ~1670 kJ
    sugar: { low: 5, high: 15 },
    salt: { low: 0.3, high: 1.5 },
    satFat: { low: 1.5, high: 3 },
    fiber: { low: 1.5, high: 3 },
  },
  liquid: {
    kcal: { low: 46, high: 93 }, // ~190 / ~390 kJ per 100 ml
    sugar: { low: 2.5, high: 10 },
    salt: { low: 0.1, high: 0.6 },
    satFat: { low: 1.5, high: 3 },
    fiber: { low: 0.5, high: 1.5 },
  },
};
