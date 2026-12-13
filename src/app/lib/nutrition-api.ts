import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map, retry } from 'rxjs/operators';
import { FoodForm, Nutrients } from '../data/thresholds';

/**
 * Product search against the Open Food Facts search-a-licious API
 * (docs: https://search.openfoodfacts.org/docs — free, no API key).
 * Used to look up nutrition values by product name while the user types.
 * Results come back under `hits` as full product documents.
 */
const SEARCH_URL = 'https://search.openfoodfacts.org/search';

interface OffNutriments {
  [key: string]: unknown;
}
interface OffFacetItem {
  key: string;
  name: string;
}
interface OffProduct {
  code: string;
  product_name?: string;
  /** Raw tag keys (e.g. `xx:nutella`), not display names. */
  brands?: string | string[];
  quantity?: string | null;
  nutriments?: OffNutriments;
}
interface SearchResponse {
  hits?: OffProduct[];
  facets?: {
    [name: string]: { items?: OffFacetItem[] } | undefined;
  };
}

/** `<lang>:<slug>` tag → its slug: the part after the first colon. */
function stripTagPrefix(tag: string): string {
  const colon = tag.indexOf(':');
  return colon === -1 ? tag : tag.slice(colon + 1);
}

/**
 * The API returns brands as tag keys (`<lang>:<slug>`, e.g. `xx:nutella`)
 * while the legacy CGI returned resolved display strings. Requesting
 * `facets=brands` makes the response carry the display form of each tag
 * (`name`) — but for tags the taxonomy can't resolve, the API echoes the
 * raw key back as the "name" (e.g. `xx:Steak 'N Shake`). So the prefix is
 * always stripped from the final value: it is a no-op for resolved names
 * (slugs contain no colon) and cleans up unresolved ones.
 */
function brandDisplay(tag: string, names: Map<string, string>): string {
  return stripTagPrefix(names.get(tag) ?? tag);
}

/** Resolve a brands field (list or string of tag keys) to a display string. */
const brandsOf = (
  b: string | string[] | undefined,
  names: Map<string, string>,
): string | undefined => {
  if (!b) return undefined;
  const tags = Array.isArray(b) ? b : [b];
  const s = tags.map((t) => brandDisplay(t, names)).join(', ');
  return s === '' ? undefined : s;
};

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
function pickWithFallback(
  n: OffNutriments | undefined,
  isLiquid: boolean,
  names: string[],
): number {
  const primary = isLiquid ? '100ml' : '100g';
  const v = pickRaw(n, primary, names);
  if (v !== null) return v;
  return pickRaw(n, primary === '100ml' ? '100g' : '100ml', names) ?? 0;
}

function mapProduct(p: OffProduct, brandNames: Map<string, string>): ProductHit | null {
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
  const satFat = pickWithFallback(nut, isLiquid, [
    'saturated-fat',
    'saturated_fat',
    'saturatedfat',
  ]);
  const fiber = pickWithFallback(nut, isLiquid, ['fiber']);

  const values = [kcal, sugar, salt, satFat, fiber];
  if (!values.some((v) => v > 0)) return null; // nothing usable to fill

  return {
    code: p.code,
    name: p.product_name,
    brands: brandsOf(p.brands, brandNames),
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
   * Search products by name (full-text, via the `q` parameter). The API
   * rate-limits from time to time (HTTP 503), so retry once. Failures are
   * left as errors so the scanner can show "unreachable" instead of "no
   * matches"; local foods and manual entry still work without this call.
   */
  search(query: string): Observable<ProductHit[]> {
    const params = new HttpParams().set('q', query).set('page_size', '5').set('facets', 'brands'); // brings tag→display-name pairs in the same response
    return this.http.get<SearchResponse>(SEARCH_URL, { params }).pipe(
      retry({ count: 1, delay: 800 }),
      map((r) => {
        const brandNames = new Map<string, string>();
        for (const item of r.facets?.['brands']?.items ?? []) {
          brandNames.set(item.key, item.name);
        }
        return (r.hits ?? [])
          .map((p) => mapProduct(p, brandNames))
          .filter((h): h is ProductHit => h !== null);
      }),
    );
  }
}
