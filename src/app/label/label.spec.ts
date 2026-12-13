import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Label } from './label';

function textInputs(root: HTMLElement): HTMLInputElement[] {
  return Array.from(root.querySelectorAll('input'))
    .map((el) => el as HTMLInputElement)
    .filter((el) => el.getAttribute('type') !== 'number');
}

function numberInputs(root: HTMLElement): HTMLInputElement[] {
  return Array.from(root.querySelectorAll('input[type="number"]')) as HTMLInputElement[];
}

function type(el: HTMLInputElement, value: string) {
  el.value = value;
  el.dispatchEvent(new Event('input', { bubbles: true }));
}

describe('Label (signal forms)', () => {
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), Label],
    });
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('hides the verdict until a nutrient has a real value', () => {
    const fixture = TestBed.createComponent(Label);
    const label = fixture.componentInstance;
    fixture.detectChanges();

    expect(label.verdict()).toBeNull();

    type(numberInputs(fixture.nativeElement)[0], '100'); // kcal
    expect(label.model().kcal).toBe(100);
    expect(label.verdict()).not.toBeNull();

    type(numberInputs(fixture.nativeElement)[0], ''); // cleared → null, not 0
    expect(label.model().kcal).toBeNull();
    expect(label.verdict()).toBeNull();
  });

  it('writes the solid/liquid choice to the model via the segmented control', () => {
    const fixture = TestBed.createComponent(Label);
    const label = fixture.componentInstance;
    fixture.detectChanges();

    const buttons = fixture.nativeElement.querySelectorAll('.segmented button');
    (buttons[1] as HTMLButtonElement).click(); // liquid
    expect(label.model().form).toBe('liquid');
  });

  it('searches for suggestions when the name is typed', async () => {
    vi.useFakeTimers();
    try {
      const fixture = TestBed.createComponent(Label);
      const label = fixture.componentInstance;
      fixture.detectChanges();

      type(textInputs(fixture.nativeElement)[0], 'cola');
      await vi.advanceTimersByTimeAsync(1050); // the component debounces name input by 1000ms

      const req = http.expectOne((r) =>
        r.url.startsWith('https://search.openfoodfacts.org/search'),
      );
      req.flush({ hits: [] });

      expect(label.suggestions().some((s) => s.icon === 'local')).toBe(true);
    } finally {
      vi.useRealTimers();
    }
  });
});
