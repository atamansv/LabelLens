# Personalization — Feature Scope (v1)

Status: **Scoped / not implemented — roadmap only. No personalization code exists yet.**
Owner: Serhii Atamaniuk · Last updated: 2026-12-22

This document scopes the **Personalization** feature for LabelLens: a user profile (goal + daily
budgets + serving size) that personalizes the *context* of a nutrition verdict **without** changing
the objective traffic-light classification. It is the first premium-leaning feature and the
foundation for a possible premium layer. No monetization plan is published with this scope; the product principles (deterministic scoring, offline-first, no backend) still apply.

---

## 1. Problem

Today the verdict is **objective and identical for everyone**: the same numbers produce the same
green/amber/red lights (EU nutrient-profiling bands) and the same template tips. Two users with very
different lives — someone cutting weight at 1,500 kcal and someone bulking at 2,800 kcal — get the
*same* words. That is correct as a **screening tool** but weak as a **personal coach**.

A free AI chatbot can already answer "is this healthy?" This feature is LabelLens's counter to that
complaint: a **deterministic, grounded, personal** layer that an LLM cannot reliably reproduce
(budgets, consistency, offline, no hallucinated numbers).

## 2. Core design principle (do not break this)

> **The traffic-light classification stays 100% objective.** Personalization adds a *context*
> layer (goal framing, % of daily budget, personalized tips) **on top of** the existing verdict.

- `classify()` and the overall green/amber/red logic in `lib/verdict.ts` are **untouched**.
- Personalization only affects **text** (`contextLine`, personalized `tips`) and a new **budget**
  block. It must never shift a light.
- Rationale: consistency + auditability is the moat. If a goal could change a light, the "evidence
  based" claim collapses.

## 3. Non-goals (explicitly out of scope for v1)

- No **AI/LLM** generated prose. (The "AI explanation" layer is a *separate, later* premium feature
  and must remain grounded in this same deterministic engine.)
- No **backend / accounts**. Stays static, `localStorage`-persisted, single-device.
- No **allergen-driven verdict flags** (the `allergies` field is captured but only *displayed* in
  v1; auto-flagging on a product requires food-ingredient data we don't model — deferred to v2).
- No **week/month trends**, no **family plans**, no **share/copy** — deferred.

---

## 4. Data model

### `src/app/data/profile.ts` (new)

```ts
export type Goal =
  | 'weight-loss' | 'muscle-gain' | 'heart-health' | 'diabetes' | 'maintenance' | 'none';

export type Allergen = 'dairy' | 'gluten' | 'peanut' | 'tree-nut' | 'egg' | 'soy';

export interface Profile {
  goal: Goal;
  /** Total daily energy budget, kcal. */
  dailyKcal: number;
  /** Total daily free-sugar budget, g (WHO: ≤ ~10% of energy). */
  dailySugar: number;
  /** Total daily salt budget, g (WHO: < 5 g). */
  dailySalt: number;
  /** Typical serving size: g for solids, ml for liquids. Drives % of daily budget. */
  servingG: number;
  /** Known allergens / intolerances (display-only in v1). */
  allergies: Allergen[];
}

/** Sensible starting values when no profile is stored. */
export const DEFAULT_PROFILE: Profile = {
  goal: 'maintenance',
  dailyKcal: 2000,
  dailySugar: 50,
  dailySalt: 5,
  servingG: 100,
  allergies: [],
};

/** Pick goal → sensible preset budgets (user can still override each field). */
export const GOAL_PRESETS: Record<Goal, Pick<Profile, 'dailyKcal' | 'dailySugar' | 'dailySalt'>> = {
  'weight-loss':  { dailyKcal: 1500, dailySugar: 35, dailySalt: 5 },
  'muscle-gain':  { dailyKcal: 2800, dailySugar: 50, dailySalt: 5 },
  'heart-health': { dailyKcal: 2000, dailySugar: 40, dailySalt: 3 },
  'diabetes':     { dailyKcal: 1800, dailySugar: 30, dailySalt: 5 },
  'maintenance':  { dailyKcal: 2000, dailySugar: 50, dailySalt: 5 },
  none:           { dailyKcal: 2000, dailySugar: 50, dailySalt: 5 },
};
```

Note: liquid products read `servingG` as **ml**; solid as **g**. The per-serving scale factor is
`profile.servingG / 100` in both cases (per-100 units → per-serving).

## 5. Feature breakdown (epics)

### 5.1 `ProfileStore` — reactive shared state
`src/app/lib/profile-store.ts` (new)

Follow the **`I18nService` pattern** (signal + sync static init + persistence), *not* the pure-
function `store.ts`, because the profile must be reactive and shared across views:

```ts
const KEY = 'label-lens:profile';

@Injectable({ providedIn: 'root' })
export class ProfileStore {
  private static detectStatic(): Profile {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) return { ...DEFAULT_PROFILE, ...JSON.parse(raw) };
    } catch { /* corrupt/absent → defaults */ }
    return { ...DEFAULT_PROFILE, allergies: [] };
  }
  readonly profile = signal<Profile>(ProfileStore.detectStatic());

  update(patch: Partial<Profile>) {
    const next = { ...this.profile(), ...patch, allergies: patch.allergies ?? this.profile().allergies };
    this.profile.set(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* ignore */ }
  }
  reset() { this.profile.set({ ...DEFAULT_PROFILE, allergies: [] }); try { localStorage.setItem(KEY, JSON.stringify(this.profile())); } catch {} }
}
```

- `@Injectable({ providedIn: 'root' })` — automatically available; **no** change needed in
  `app.config.ts` (consistent with how `I18nService`/`ScannerBus` are consumed via `inject`).
- Sync `detectStatic()` init is required so the signal has a value before first CD in zoneless mode.

### 5.2 `Profile` view + route + nav
- `src/app/profile/profile.ts / profile.html / profile.css` (new) — form: goal select, daily
  kcal / sugar / salt number inputs, serving-size input, allergy checkboxes, save + reset.
  Auto-saves on every change (mirrors how the language switch persists immediately) and shows a
  confirmation toast.
- `src/app/app.routes.ts` — add `{ path: 'profile', component: Profile, title: 'Your profile · LabelLens' }`.
- **Nav placement decision (choose one; recommend A):**
  - **A (recommended):** a **settings/gear icon** in the top bar → `/profile`. Keeps the bottom nav
    at the current 4 food-facing tabs (cleaner on mobile). 
  - B: a 5th "Profile" tab in *both* top and bottom nav (simpler code, more crowded on small screens).
- `src/app/app.html` — add the gear/link + `routerLinkActive`.
- `src/app/app.ts` — no new logic needed (it only hosts the language switcher); the gear lives in
  the template.

### 5.3 Verdict engine extension — the `personal` block
`src/app/lib/verdict.ts` (modify)

Add an **optional** `profile` parameter and a **`personal?`** output. Existing fields unchanged:

```ts
export interface Budget { kcalPct: number; sugarPct: number; saltPct: number; }

export interface Personal {
  goal: Goal;
  servingG: number;
  budget: Budget;      // % of daily budget consumed by one serving
  contextLine: string; // localized: "{goal} … {pct} …"
  tips: string[];      // 1–3 goal/budget-driven tips, localized
}

export interface Verdict {
  overall: Light; headline: string; blurb: string; rows: VerdictRow[]; tips: string[];
  personal?: Personal; // present only when a non-zero-budget profile is passed
}

export function buildVerdict(n: Nutrients, form: FoodForm, tr: Translations, profile?: Profile): Verdict {
  // ... all existing rows/overall/headline/blurb/tips logic stays identical ...
  const v = { overall, headline, blurb, rows, tips: tips.slice(0, 3) };
  if (profile && profile.dailyKcal > 0 && profile.servingG > 0) {
    v.personal = buildPersonal(n, form, tr, profile);
  }
  return v;
}

function buildPersonal(n: Nutrients, form: FoodForm, tr: Translations, p: Profile): Personal {
  const scale = p.servingG / 100;
  const budget = {
    kcalPct:  p.dailyKcal  > 0 ? (n.kcal  * scale) / p.dailyKcal  * 100 : 0,
    sugarPct: p.dailySugar > 0 ? (n.sugar * scale) / p.dailySugar * 100 : 0,
    saltPct:  p.dailySalt  > 0 ? (n.salt  * scale) / p.dailySalt  * 100 : 0,
  };
  const contextLine = tr.verdict.personal.context; // {goal}, {pct} placeholders → fill()
  const tips = buildPersonalTips(tr, p, budget);   // goal + highest-budget % → 1–3 tips
  return { goal: p.goal, servingG: p.servingG, budget: roundPct(budget), contextLine, tips };
}
```

- **Budget math:** product values are per 100 g/ml; one serving = `value × (servingG / 100)`;
  `% of daily` = per-serving ÷ daily budget × 100. Guard every division.
- **Tips selection:** pick tips by (a) the goal and (b) which budget % is highest / over a flag
  threshold (e.g. sugar > 10% of budget on a `diabetes` goal). Keep ≤ 3, dedup against the base
  `tips` so we don't repeat the same line.
- `roundPct` → `Math.round` for display.
- All user-facing strings come from `tr.verdict.personal.*` → **fully localized, type-checked**.

### 5.4 Scanner integration + render
`src/app/label/label.ts` (modify)

- `private store = inject(ProfileStore);`
- The existing `verdict` computed becomes: `buildVerdict(n, this.form(), this.i18n.translations(), this.store.profile())`.
  Reading `store.profile()` and `i18n.translations()` inside the computed makes it re-evaluate on
  **both** a language change **and** a profile change (zoneless, no manual tick). 
- `relocalize()` is unchanged (it only handles name/suggestion re-localization); the computed
  re-run handles verdict re-render.
- `reset()`/`save()`/`apply()` need no change (they set inputs; the computed recomputes).

`src/app/label/label.html` (modify) — inside the verdict card, after the rows/tips:

```html
@if (v.personal; as p) {
  <div class="personal">
    <p class="pctx">{{ p.contextLine }}</p>
    <div class="pbudget">
      <span>{{ 'verdict.personal.budgetKcal'  | t: { pct: p.budget.kcalPct  } }}</span>
      <span>{{ 'verdict.personal.budgetSugar' | t: { pct: p.budget.sugarPct } }}</span>
      <span>{{ 'verdict.personal.budgetSalt'  | t: { pct: p.budget.saltPct  } }}</span>
    </div>
    @if (p.tips.length) { <strong>{{ 'verdict.personal.tipsTitle' | t }}</strong><ul>@for (t of p.tips; track t) {<li>{{ t }}</li>}</ul> }
  </div>
}
```

`src/app/label/label.css` — add `.personal` styles using existing tokens (`--accent`, `--accent-soft`,
`--line`, `--radius`).

### 5.5 Foods & Saved — deliberate decision

**Leave unchanged (objective only).** The Foods list and Saved cards keep showing the objective
badge + rows. The `personal` block is a **scanner-detail-only** feature.

- Rationale: list views must stay scannable; a personalized context line per card is noise.
- When a user re-opens a Saved/food item in the scanner (`open()` → `ScannerBus` → `/scan`), the
  scanner applies the profile, so the *detail* view personalizes automatically. No data change
  needed in `store.ts` / `foods.ts` / `saved.ts`.

### 5.6 Internationalization (all six languages)

Add to the `Translations` interface (`src/app/lib/i18n.ts`) and to **every** dictionary
(`en/uk/es/fr/de/pl`), so a missing key is a compile error:

```ts
nav: { /* existing */ profile: string; }              // "Profile"
profile: {
  title: string; sub: string;
  goalLabel: string; goals: Record<Goal, string>;
  kcalLabel: string; kcalHint: string;
  sugarLabel: string; sugarHint: string;
  saltLabel: string; saltHint: string;
  servingLabel: string; servingHint: string;
  allergiesLabel: string; allergies: Record<Allergen, string>;
  save: string; reset: string; savedMsg: string;
}
verdict: { /* existing */ personal: {
  context: string;        // e.g. "For your '{goal}' goal, one serving is about {pct}% of your daily energy."
  budgetKcal: string; budgetSugar: string; budgetSalt: string;  // "{pct}%"
  tipsTitle: string;
  tipKcal: string; tipSugar: string; tipSalt: string; tipGoal: string; // {pct} / {goal} placeholders
} }
```

### 5.7 Unit tests (first tests in the repo)

`src/app/lib/verdict.spec.ts` (new) — `buildVerdict` is a pure function; ideal first tests:

- Lights are **invariant to profile** (same `n`/`form` ⇒ same `overall` + `rows` with and without a profile).
- Budget % math for a known input (e.g. cola, 250 ml, 2000 kcal goal).
- Guarded divisions: `dailyKcal = 0` ⇒ `personal` is **undefined** (no block, no NaN).
- Liquid vs solid uses the same `servingG/100` scale (no per-form branching in the budget).
- Personalized tip count ≤ 3 and deduped against base tips.

Run via `ng test` (Vitest, already configured).

---

## 6. File-level change list

| File | Change |
|------|--------|
| `src/app/data/profile.ts` | **new** — `Profile`, `Goal`, `Allergen`, `DEFAULT_PROFILE`, `GOAL_PRESETS` |
| `src/app/lib/profile-store.ts` | **new** — reactive `ProfileStore` (`signal` + `localStorage`) |
| `src/app/lib/verdict.ts` | **modify** — optional `profile` param; `Personal`/`Budget`; `buildPersonal` |
| `src/app/lib/i18n.ts` | **modify** — `nav.profile`, `profile.*`, `verdict.personal.*` on the `Translations` interface |
| `src/app/i18n/{en,uk,es,fr,de,pl}.ts` | **modify** — add the new keys to **all six** dictionaries |
| `src/app/profile/profile.ts` | **new** — `Profile` component (form, auto-save, reset) |
| `src/app/profile/profile.html` | **new** — profile form markup |
| `src/app/profile/profile.css` | **new** — form + budget styles (reuse design tokens) |
| `src/app/label/label.ts` | **modify** — inject `ProfileStore`; pass profile into `buildVerdict` |
| `src/app/label/label.html` | **modify** — render the `personal` block in the verdict card |
| `src/app/label/label.css` | **modify** — `.personal` styles |
| `src/app/app.routes.ts` | **modify** — add `profile` route |
| `src/app/app.html` | **modify** — add settings-gear → `/profile` (option A) |
| `src/app/lib/verdict.spec.ts` | **new** — first unit tests |

**Unchanged (intentionally):** `app.config.ts`, `data/thresholds.ts`, `data/foods.ts`,
`data/myths.ts`, `lib/store.ts`, `lib/scanner.ts`, `lib/nutrition-api.ts`, `foods/*`, `saved/*`,
`myths/*`.

---

## 7. Reactivity / zoneless notes

- Zoneless + OnPush by default (no `zone.js`). All reactivity is via signals/computed/effect.
- `ProfileStore.profile` is a signal; reading it inside `Label`'s `verdict` computed registers the
  dependency, so editing a budget re-renders the verdict with no `ApplicationRef.tick()`.
- Persistence failures (`localStorage` full/unavailable) are swallowed — the in-memory signal
  still works (same resilience as the existing `store.ts` / `I18nService`).

## 8. Edge cases

- **No profile / zero budgets** ⇒ `personal` is `undefined`; scanner shows the normal objective
  verdict and a subtle "Set your goals → Profile" link. No `NaN`, no crash.
- **Corrupt stored JSON** ⇒ `detectStatic()` falls back to `DEFAULT_PROFILE`.
- **Serving size** applies to both solids (g) and liquids (ml) via the same `/100` scale.
- **Profile vs language switching** ⇒ both are signals; the single computed re-runs on either.
- **Privacy** ⇒ profile never leaves the device (consistent with the offline-first promise).

## 9. Acceptance criteria

1. `/profile` lets the user set goal, daily kcal/sugar/salt, serving size, and allergies; choices
   persist in `localStorage` and survive reload.
2. In the scanner, after entering a product, the verdict shows a **personal** block: a goal-referencing
   context line, % of daily budget for kcal/sugar/salt (per serving), and ≤ 3 personalized tips.
3. **Objective invariance:** the same numbers produce identical lights/rows whether or not a profile
   is set (proven by `verdict.spec.ts`).
4. Fully localized across all six languages; a missing key fails the build.
5. `ng build` and `ng test` pass; no `console` errors; works offline.

## 10. Phased delivery

- **Phase A (this scope):** `ProfileStore` + `Profile` view + `verdict` `personal` block + scanner
  render + i18n(×6) + `verdict.spec.ts`.
- **Phase B (later, deferred):** allergen-aware flags (needs ingredient data), week/month trends,
  share/copy a personalized verdict, **AI explanation layer** (grounded, premium), family plans.

## 11. Open questions

1. **Nav:** confirm settings-gear (A) vs 5th tab (B).
2. **Budget display:** single "% of daily" per nutrient, or a small progress bar per nutrient?
3. **Serving size UX:** one number, or separate "per 100 g vs per serving" toggle (lets the user
   enter a real portion, e.g. 50 g chocolate)?
4. **Goal ↔ budget coupling:** should picking a goal *auto-fill* budgets (via `GOAL_PRESETS`) and
   lock them until the user edits, or just prefill-and-allow-immediate-edit?
