import { FoodForm, Light, Nutrients, THRESHOLDS } from '../data/thresholds';
import { Translations, fill } from './i18n';

export interface VerdictRow {
  label: string;
  value: string;
  light: Light;
  line: string;
}

export interface Verdict {
  overall: Light;
  headline: string;
  blurb: string;
  rows: VerdictRow[];
  tips: string[];
}

/**
 * Classify a value against a band. For "the lower the better" nutrients,
 * at-or-below `low` is green and at-or-above `high` is red. For fiber the
 * direction is reversed (more is better).
 */
export function classify(
  v: number,
  th: { low: number; high: number },
  goodWhenHigh = false,
): Light {
  if (goodWhenHigh) {
    if (v >= th.high) return 'green';
    if (v <= th.low) return 'red';
    return 'amber';
  }
  if (v <= th.low) return 'green';
  if (v >= th.high) return 'red';
  return 'amber';
}

const fmt = (v: number) => (Number.isInteger(v) ? v.toString() : v.toFixed(1));

/**
 * Build a plain-language verdict for a set of nutrition values, in the
 * active language (`tr`). The overall call weighs energy, sugar, salt and
 * saturated fat; fiber is shown as a bonus signal, not a penalty.
 */
export function buildVerdict(n: Nutrients, form: FoodForm, tr: Translations): Verdict {
  const v = tr.verdict;
  const t = THRESHOLDS[form];
  const per = form === 'liquid' ? v.per100ml : v.per100g;
  const fiber = n.fiber ?? 0;

  const kcalLight = classify(n.kcal, t.kcal);
  const sugarLight = classify(n.sugar, t.sugar);
  const saltLight = classify(n.salt, t.salt);
  const fatLight = classify(n.satFat, t.satFat);
  const fiberLight = classify(fiber, t.fiber, true);

  const tsp = (g: number) => (g > 0 ? fill(v.tsp, { v: fmt(g / 4) }) : '');

  const rows: VerdictRow[] = [
    {
      label: v.lblEnergy,
      value: fill(v.valEnergy, { v: fmt(n.kcal), u: v.unitKcal, per }),
      light: kcalLight,
      line: kcalLight === 'green' ? v.kcalGreen : kcalLight === 'amber' ? v.kcalAmber : v.kcalRed,
    },
    {
      label: v.lblSugar,
      value: fill(v.valSugar, { v: fmt(n.sugar), u: v.unitG, per, tsp: tsp(n.sugar) }),
      light: sugarLight,
      line:
        sugarLight === 'green' ? v.sugarGreen : sugarLight === 'amber' ? v.sugarAmber : v.sugarRed,
    },
    {
      label: v.lblSalt,
      value: fill(v.valSalt, { v: fmt(n.salt), u: v.unitG, per }),
      light: saltLight,
      line: saltLight === 'green' ? v.saltGreen : saltLight === 'amber' ? v.saltAmber : v.saltRed,
    },
    {
      label: v.lblSatFat,
      value: fill(v.valFat, { v: fmt(n.satFat), u: v.unitG, per }),
      light: fatLight,
      line: fatLight === 'green' ? v.fatGreen : fatLight === 'amber' ? v.fatAmber : v.fatRed,
    },
    {
      label: v.lblFiber,
      value: fill(v.valFiber, { v: fmt(fiber), u: v.unitG, per }),
      light: fiberLight,
      line:
        fiberLight === 'green' ? v.fiberGreen : fiberLight === 'amber' ? v.fiberAmber : v.fiberRed,
    },
  ];

  const neg = [kcalLight, sugarLight, saltLight, fatLight];
  const reds = neg.filter((l) => l === 'red').length;
  const ambers = neg.filter((l) => l === 'amber').length;
  const score = reds * 3 + ambers;
  const overall: Light = score >= 3 ? 'red' : score > 0 ? 'amber' : 'green';

  let headline: string;
  let blurb: string;
  if (overall === 'green') {
    headline = v.headGreen;
    blurb = v.blurbGreen;
  } else if (overall === 'amber') {
    headline = v.headAmber;
    blurb = v.blurbAmber;
  } else {
    headline = v.headRed;
    const issues: string[] = [];
    if (sugarLight === 'red') issues.push(fill(v.issueSugar, { v: fmt(n.sugar) }));
    if (saltLight === 'red') issues.push(fill(v.issueSalt, { v: fmt(n.salt) }));
    if (fatLight === 'red') issues.push(fill(v.issueFat, { v: fmt(n.satFat) }));
    if (kcalLight === 'red') issues.push(fill(v.issueEnergy, { v: fmt(n.kcal) }));
    blurb = fill(v.blurbRed, { issues: issues.join(', '), per });
  }

  const tips: string[] = [];
  if (sugarLight !== 'green') tips.push(v.tipSugar);
  if (saltLight !== 'green') tips.push(v.tipSalt);
  if (fatLight !== 'green') tips.push(v.tipFat);
  if (fiberLight === 'red') tips.push(v.tipFiber);

  return { overall, headline, blurb, rows, tips: tips.slice(0, 3) };
}
