import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { NutritionApi } from './nutrition-api';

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

      http.expectOne((req) => req.url.includes('/cgi/search.pl')).flush('unavailable', {
        status: 503,
        statusText: 'Service Unavailable',
      });

      // The retry is scheduled with an 800ms delay — advance time deterministically.
      await vi.advanceTimersByTimeAsync(850);

      http.expectOne((req) => req.url.includes('/cgi/search.pl')).flush('unavailable', {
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
    let hits: { name: string }[] | undefined;

    api.search('cola').subscribe((result) => {
      hits = result;
    });

    http.expectOne((req) => req.url.includes('/cgi/search.pl')).flush({
      products: [
        {
          code: '123',
          product_name: 'Cola',
          nutriments: { 'energy-kcal_100ml': 42, sugars_100ml: 10.6, salt_100ml: 0.05 },
        },
      ],
    });

    expect(hits).toEqual([expect.objectContaining({ name: 'Cola', code: '123' })]);
  });
});
