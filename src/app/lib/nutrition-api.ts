import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map, retry } from 'rxjs/operators';
import { FoodForm, Nutrients } from '../data/thresholds';

/**
 * Product search against the Open Food Facts database (free, no API key).
 * Used to look up nutrition values by product name while the user types.
 */
const OFF_URL = 'https://world.openfoodfacts.org/cgi/search.pl';

interface OffNutriments {
  [key: string]: unknown;
}
interface OffProduct {
  code: string;
  product_name?: string;
  brands?: string;
  quantity?: string;
  nutriments?: OffNutriments;
}
interface OffSearchResponse {
  code?: string;
  count?: number;
  products?: OffProduct[];
}

export interface ProductHit {
  code: string;
  name: string;
  brands?: string;
  url: string;
  form: FoodForm;
  n: Nutrients;
}

const round1 = (v: number) => Math.round(v * 10) / 10;

function toNum(v: unknown): number {
  if (typeof v === 'number' && Number.isFinite(v)) return v;
  if (typeof v === 'string' && v.trim() !== '') {
    const f = parseFloat(v);
    if (Number.isFinite(f)) return f;
  }
  return 0;
}

const present = (v: unknown) => v !== null && v !== undefined && v !== '';

/** First value among the given nutrient key names for the suffix, or null. */
function pickRaw(n: OffNutriments | undefined, suffix: string, names: string[]): number | null {
  if (!n) return null;
  for (const name of names) {
    const raw = n[`${name}_${suffix}`];
    if (present(raw)) return toNum(raw);
  }
  return null;
}

/**
 * Pick a nutrient, preferring the per-100ml value for liquids and falling
 * back to per-100g when a product only has one set.
 */
function pickWithFallback(n: OffNutriments | undefined, isLiquid: boolean, names: string[]): number {
  const primary = isLiquid ? '100ml' : '100g';
  const v = pickRaw(n, primary, names);
  if (v !== null) return v;
  return pickRaw(n, primary === '100ml' ? '100g' : '100ml', names) ?? 0;
}

function mapProduct(p: OffProduct): ProductHit | null {
  if (!p.product_name || !p.nutriments) return null;
  const nut = p.nutriments;

  const qty = (p.quantity ?? '').toLowerCase();
  const hasMlKeys = ['energy', 'sugars', 'salt'].some((k) => present(nut[`${k}_100ml`]));
  const looksLikeLiquidQty = /(\d+(\.\d+)?\s*)(ml|l)\b/.test(qty);
  const isLiquid = hasMlKeys || looksLikeLiquidQty;

  // OFF stores "energy" in kJ and "energy-kcal" in kcal, usually with a _100g
  // key even for liquids — so fall back across 100g/100ml like the other nutrients.
  const kcalDirect = pickWithFallback(nut, isLiquid, ['energy-kcal', 'energy_kcal']);
  const kj = pickWithFallback(nut, isLiquid, ['energy', 'energy-kj', 'energy_kj']);
  const kcal = kcalDirect > 0 ? kcalDirect : round1(kj / 4.184);
  const sugar = pickWithFallback(nut, isLiquid, ['sugars']);
  const salt = pickWithFallback(nut, isLiquid, ['salt']);
  const satFat = pickWithFallback(nut, isLiquid, ['saturated-fat', 'saturated_fat', 'saturatedfat']);
  const fiber = pickWithFallback(nut, isLiquid, ['fiber']);

  const values = [kcal, sugar, salt, satFat, fiber];
  if (!values.some((v) => v > 0)) return null; // nothing usable to fill

  return {
    code: p.code,
    name: p.product_name,
    brands: p.brands || undefined,
    url: `https://world.openfoodfacts.org/product/${p.code}`,
    form: isLiquid ? 'liquid' : 'solid',
    n: {
      kcal: round1(kcal),
      sugar: round1(sugar),
      salt: round1(salt),
      satFat: round1(satFat),
      fiber: round1(fiber),
    },
  };
}

@Injectable({ providedIn: 'root' })
export class NutritionApi {
  private http = inject(HttpClient);

  /**
   * Search products by name. The community API rate-limits from time to
   * time (HTTP 503), so retry once. Failures are left as errors so the
   * scanner can show "unreachable" instead of "no matches"; local foods
   * and manual entry still work without this call.
   */
  search(query: string): Observable<ProductHit[]> {
    const params = new HttpParams()
      .set('search_terms', query)
      .set('search_simple', '1')
      .set('action', 'process')
      .set('json', '1')
      .set('page_size', '5')
      .set('fields', 'code,product_name,brands,quantity,nutriments');
    return this.http.get<OffSearchResponse>(OFF_URL, { params }).pipe(
      retry({ count: 1, delay: 800 }),
      map((r) => (r.products ?? []).map(mapProduct).filter((h): h is ProductHit => h !== null)),
    );
  }
}
