import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { NutritionApi, ProductHit } from './nutrition-api';

describe('NutritionApi.search', () => {
  let api: NutritionApi;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), NutritionApi],
    });
    api = TestBed.inject(NutritionApi);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
  });

  it('propagates HTTP failures after retry so the scanner can show unreachable, not empty', async () => {
    const values: unknown[] = [];
    const errors: unknown[] = [];

    vi.useFakeTimers();
    try {
      api.search('cola').subscribe({
        next: (hits) => values.push(hits),
        error: (err) => errors.push(err),
      });

      http
        .expectOne((req) => req.url.startsWith('https://search.openfoodfacts.org/search'))
        .flush('unavailable', { status: 503, statusText: 'Service Unavailable' });

      // The retry is scheduled with an 800ms delay — advance time deterministically.
      await vi.advanceTimersByTimeAsync(850);

      http
        .expectOne((req) => req.url.startsWith('https://search.openfoodfacts.org/search'))
        .flush('unavailable', {
          status: 503,
          statusText: 'Service Unavailable',
        });

      expect(values).toEqual([]);
      expect(errors.length).toBe(1);
    } finally {
      vi.useRealTimers();
    }
  });

  it('still returns mapped hits when the API succeeds', () => {
    let hits: ProductHit[] | undefined;

    api.search('cola').subscribe((result) => {
      hits = result;
    });

    http
      .expectOne((req) => req.url.startsWith('https://search.openfoodfacts.org/search'))
      .flush({
        hits: [
          {
            code: '123',
            product_name: 'Cola',
            brands: ['xx:cola-co'],
            nutriments: { 'energy-kcal_100ml': 42, sugars_100ml: 10.6, salt_100ml: 0.05 },
          },
        ],
        facets: {
          brands: { items: [{ key: 'xx:cola-co', name: 'Cola Co', count: 1, selected: false }] },
        },
      });

    // the brands facet resolves the tag key to its display name
    expect(hits).toEqual([
      expect.objectContaining({ name: 'Cola', code: '123', brands: 'Cola Co' }),
    ]);
  });

  it('falls back to the slug without the language prefix when the tag is not in the facets', () => {
    let hits: ProductHit[] | undefined;

    api.search('soda').subscribe((result) => {
      hits = result;
    });

    http
      .expectOne((req) => req.url.startsWith('https://search.openfoodfacts.org/search'))
      .flush({
        hits: [
          {
            code: '999',
            product_name: 'Generic Soda',
            brands: ['xx:generic-soda'],
            nutriments: { energy_100ml: 20, sugars_100ml: 5 },
          },
        ],
        facets: { brands: { items: [] } },
      });

    expect(hits).toEqual([
      expect.objectContaining({ name: 'Generic Soda', code: '999', brands: 'generic-soda' }),
    ]);
  });

  it('strips the language prefix when the facets echo an unresolved tag back as its name', () => {
    let hits: ProductHit[] | undefined;

    api.search('shake').subscribe((result) => {
      hits = result;
    });

    // for tags the taxonomy can't resolve, the API echoes the raw key as `name`
    http
      .expectOne((req) => req.url.startsWith('https://search.openfoodfacts.org/search'))
      .flush({
        hits: [
          {
            code: '888',
            product_name: 'Milkshake',
            brands: ["xx:Steak 'N Shake"],
            nutriments: { energy_100ml: 60, sugars_100ml: 6 },
          },
        ],
        facets: {
          brands: {
            items: [{ key: "xx:Steak 'N Shake", name: "xx:Steak 'N Shake", count: 4 }],
          },
        },
      });

    expect(hits).toEqual([
      expect.objectContaining({
        name: 'Milkshake',
        code: '888',
        brands: "Steak 'N Shake",
      }),
    ]);
  });

  it('maps _100ml keys to liquid form and converts kJ to kcal', () => {
    const hits: ProductHit[] = [];

    api.search('juice').subscribe((result) => hits.push(...result));

    http
      .expectOne((req) => req.url.startsWith('https://search.openfoodfacts.org/search'))
      .flush({
        hits: [
          {
            code: '456',
            product_name: 'Orange Juice',
            brands: 'xx:juco',
            // energy in kJ only → must convert (1000 kJ / 4.184 ≈ 239.0 kcal)
            nutriments: { energy_100ml: 1000, sugars_100ml: 10, salt_100ml: 0.1 },
          },
        ],
      });

    expect(hits).toEqual([
      expect.objectContaining({
        name: 'Orange Juice',
        form: 'liquid',
        n: expect.objectContaining({ kcal: 239.0, sugar: 10, salt: 0.1 }),
      }),
    ]);
  });

  it('drops products without any usable nutrient value', () => {
    const hits: ProductHit[] = [];

    api.search('water').subscribe((result) => hits.push(...result));

    http
      .expectOne((req) => req.url.startsWith('https://search.openfoodfacts.org/search'))
      .flush({ hits: [{ code: '789', product_name: 'Plain Water', nutriments: {} }] });

    expect(hits).toEqual([]);
  });
});
