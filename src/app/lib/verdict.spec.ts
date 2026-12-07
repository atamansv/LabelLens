import { buildVerdict, classify } from './verdict';
import { ALL } from '../i18n';

const tr = ALL.en;

describe('classify', () => {
  const th = { low: 5, high: 15 };

  it('bands "lower is better" values: at-or-below low is green', () => {
    expect(classify(5, th)).toBe('green');
    expect(classify(0, th)).toBe('green');
  });

  it('values between the bands are amber', () => {
    expect(classify(10, th)).toBe('amber');
  });

  it('at-or-above high is red', () => {
    expect(classify(15, th)).toBe('red');
    expect(classify(20, th)).toBe('red');
  });

  it('reverses the direction when goodWhenHigh is set (fiber)', () => {
    expect(classify(15, th, true)).toBe('green'); // at-or-above high is good
    expect(classify(0, th, true)).toBe('red'); // at-or-below low is bad
    expect(classify(10, th, true)).toBe('amber'); // between the bands
  });
});

describe('buildVerdict', () => {
  it('calls an all-low profile green with no tips', () => {
    // solid bands: kcal ≤ 203, sugar ≤ 5, salt ≤ 0.3, satFat ≤ 1.5, fiber ≥ 3
    const v = buildVerdict({ kcal: 100, sugar: 2, salt: 0.1, satFat: 1, fiber: 4 }, 'solid', tr);
    expect(v.overall).toBe('green');
    expect(v.headline).toBe(tr.verdict.headGreen);
    expect(v.tips).toHaveLength(0);
  });

  it('flags a high-sugar profile red and tips about the sugar', () => {
    // solid sugar band: red at ≥ 15 g
    const v = buildVerdict({ kcal: 250, sugar: 20, salt: 0.2, satFat: 1, fiber: 1 }, 'solid', tr);
    const sugarRow = v.rows.find((r) => r.label === tr.verdict.lblSugar);
    expect(sugarRow?.light).toBe('red');
    expect(v.overall).toBe('red');
    expect(v.tips).toContain(tr.verdict.tipSugar);
  });

  it('uses per-100g wording for solids and per-100ml for liquids', () => {
    const n = { kcal: 10, sugar: 1, salt: 0.1, satFat: 0.1, fiber: 0 };
    const solid = buildVerdict(n, 'solid', tr);
    const liquid = buildVerdict(n, 'liquid', tr);
    expect(solid.rows[0].value).toContain(tr.verdict.per100g);
    expect(liquid.rows[0].value).toContain(tr.verdict.per100ml);
  });

  it('converts sugar grams to teaspoons in the value line', () => {
    const v = buildVerdict({ kcal: 250, sugar: 20, salt: 0.2, satFat: 1, fiber: 1 }, 'solid', tr);
    // 20 g sugar → 5 teaspoons
    expect(v.rows[1].value).toContain(tr.verdict.tsp.replace('{v}', '5'));
  });

  it('formats non-integer values with one decimal', () => {
    const v = buildVerdict(
      { kcal: 100, sugar: 2.25, salt: 0.15, satFat: 1, fiber: 0 },
      'solid',
      tr,
    );
    const sugarRow = v.rows.find((r) => r.label === tr.verdict.lblSugar);
    expect(sugarRow?.value).toContain('2.3'); // 2.25 rounded via toFixed(1)
  });

  it('weights the overall call: any red alone is enough for red', () => {
    // only sugar is red; kcal/salt/satFat are green, fiber is not weighed
    const v = buildVerdict({ kcal: 100, sugar: 20, salt: 0.1, satFat: 1, fiber: 0 }, 'solid', tr);
    expect(v.overall).toBe('red');
  });

  it('calls an amber profile amber when the score stays below the red line', () => {
    // solid bands: kcal 300 and sugar 10 are amber (score 2), salt and fat green
    const v = buildVerdict({ kcal: 300, sugar: 10, salt: 0.1, satFat: 1, fiber: 0 }, 'solid', tr);
    expect(v.overall).toBe('amber');
    expect(v.headline).toBe(tr.verdict.headAmber);
  });

  it('caps the tips at three', () => {
    // sugar red, salt amber, satFat amber, fiber red → 4 candidate tips
    const v = buildVerdict({ kcal: 300, sugar: 20, salt: 1.0, satFat: 2.5, fiber: 0 }, 'solid', tr);
    expect(v.tips).toHaveLength(3);
  });

  it('renders the red blurb with the list of issues', () => {
    const v = buildVerdict({ kcal: 500, sugar: 20, salt: 2, satFat: 4, fiber: 0 }, 'solid', tr);
    expect(v.blurb).toContain(tr.verdict.issueSugar.replace('{v}', '20'));
    expect(v.blurb).toContain(tr.verdict.issueSalt.replace('{v}', '2'));
  });
});
