# LabelLens — Architecture Guide (for fast reasoning)

This is the working map of the codebase. Read this before editing; the "How to change X" recipes near the bottom are the fastest way to make common modifications safely.

> **Keep this file true.** If a change makes a claim here wrong, fix the claim in the same commit. This file is part of the contract between the human and the AI that works on this repo — see [docs/AI-WORKFLOW.md](docs/AI-WORKFLOW.md).
>
> Last synced with the code: 2026-12-22 (v1.0.0).

## What LabelLens is

A mobile-first Angular web app that turns a food nutrition label into a **plain-language verdict** (traffic lights: green / amber / red), with four views:

1. **Scan** (`/scan`, the default route) — the label scanner. Type a product name to get auto-suggestions (built-in list + Open Food Facts), or enter values manually (per 100 g, or per 100 ml for drinks) in a Signal Forms form. Produces a verdict you can save.
2. **Foods** (`/foods`) — a searchable/categorizable database of 30 typical foods with typical values; each opens in the scanner.
3. **Myths** (`/myths`) — 12 "myth vs fact" cards with `myth` / `half-true` tags.
4. **Saved** (`/saved`) — labels the user saved, persisted in `localStorage`; can re-open in the scanner or export JSON.

Fully **localized** into 6 languages: `en`, `uk`, `es`, `fr`, `de`, `pl`. There is **no backend** — it is a static app; the only external dependency is the Open Food Facts search API, and every feature degrades gracefully when it is unreachable or the user enters values manually.

## Tech stack & the non-obvious bits

- **Angular 22** (`@angular/core ^22.3.3`), built with the `@angular/build:application` builder (esbuild/Vite based — not webpack). CI / Pages deploy run Node 24; `package.json` `engines` is `^22.22.3 || ^24.15.0 || >=26.0.0`.
- **TypeScript `~6.0.3`** (TS 6.0 is the minimum for Angular 22).
- **Zoneless change detection is the default** in Angular 22. `package.json` has **no `zone.js`** and `app.config.ts` registers **no zone provider** — so the app runs zoneless and its components are **`OnPush` by default**. This is load-bearing: see "Change-detection gotchas" below.
- **HTTP is fetch-backed** by default (`provideHttpClient()`). `NutritionApi` uses `HttpClient.get`.
- **Standalone components only.** There is **no `app.module.ts` / `NgModule`**. `main.ts` calls `bootstrapApplication(App, appConfig)`. Every feature is a standalone component with `imports: [...]`.
- **Router uses hash location** (`provideRouter(routes, withHashLocation())`) and **lazy-loaded views** (`loadComponent` in `app.routes.ts`) — deep links look like `http://host/#/foods`, and each view is its own chunk.
- **Signal Forms** for the scanner: `Label` wraps its model signal with `form(this.model)` from `@angular/forms/signals` and binds inputs with `formField`. Nutrient fields are `number | null` (empty input ≠ real `0`).
- **Testing: Vitest** via `@angular/build:unit-test` (`ng test`) — **42 tests in 5 spec files**: `lib/verdict.spec.ts`, `lib/i18n.spec.ts`, `lib/nutrition-api.spec.ts`, `lib/store.spec.ts`, `label/label.spec.ts`. `tsconfig.spec.json` is set up (`vitest/globals`).
- **Prettier**: `printWidth: 100`, `singleQuote: true`, Angular parser for `.html`.
- **TypeScript strictness:** `tsconfig.json` sets `"strict": true` (plus `noImplicitOverride`, `noPropertyAccessFromIndexSignature`, `noImplicitReturns`, `noFallthroughCasesInSwitch`, `isolatedModules`, and Angular's `strictInjectionParameters` / `strictInputAccessModifiers`).

## Repository layout (accurate)

```
label-lens/
├── angular.json            # build=application, serve=dev-server, test=unit-test(Vitest)
├── package.json            # Angular 22, TS ~6.0, vitest, prettier; packageManager npm@11.19.1
├── tsconfig.json           # base compiler options (strict: true)
├── tsconfig.app.json       # builds src/**, excludes *.spec.ts
├── tsconfig.spec.json      # test config; types: vitest/globals
├── .prettierrc             # 100 cols, single quotes, angular html parser
├── .github/workflows/      # ci.yml (format, build, test), deploy.yml (GitHub Pages)
├── docs/                   # design docs + AI-WORKFLOW.md; see "Where is X?" below
├── public/
│   └── favicon.ico         # the only public asset
└── src/
    ├── index.html          # app shell markup (<app-root>)
    ├── main.ts             # bootstrapApplication(App, appConfig)
    ├── styles.css          # global styles + CSS custom properties (design tokens)
    └── app/
        ├── app.ts          # Root standalone component: shell (topbar, nav, <router-outlet>, bottombar)
        ├── app.html/.css   # layout + language switcher
        ├── app.routes.ts   # '', 'scan', 'foods', 'myths', 'saved', '**' — all lazy-loaded
        ├── app.config.ts   # providers (see below)
        ├── label/          # VIEW: scanner (Signal Forms) + extracted VerdictCard component
        │   ├── label.ts/.html/.css
        │   ├── label.spec.ts
        │   ├── verdict-card.ts/.html/.css
        ├── foods/          # VIEW: food database
        ├── myths/          # VIEW: myth cards
        ├── saved/          # VIEW: saved labels
        ├── lib/            # THE ENGINE (framework-ish, mostly UI-independent)
        │   ├── i18n.ts      # I18nService + Translations type + fill()
        │   ├── scanner.ts   # ScannerBus (signal-based cross-view prefill)
        │   ├── nutrition-api.ts # search-a-licious API client (product search)
        │   ├── verdict.ts   # buildVerdict() + classify() — the scoring brain
        │   ├── store.ts     # localStorage persistence for saved labels
        │   └── *.spec.ts    # unit tests for verdict, i18n, nutrition-api, store
        ├── data/
        │   ├── thresholds.ts # THRESHOLDS bands + Nutrients/FoodForm/Light types
        │   ├── foods.ts     # FOODS: numbers only (id, cat, form, n)
        │   └── myths.ts     # MYTHS: id + tag only
        └── i18n/
            ├── index.ts     # ALL = { en, uk, es, fr, de, pl }
            └── en.ts uk.ts es.ts fr.ts de.ts pl.ts   # full Translations each
```

`app.config.ts` providers, in order: `provideBrowserGlobalErrorListeners()`, `provideHttpClient()`, `provideRouter(routes, withHashLocation())`. **No zone provider** (zoneless by default), **no service worker**.

## How the pieces fit together (data flow)

The app is a small pipeline: **inputs → thresholds → verdict → localized text → signal-driven view**.

```
                      ┌────────────── I18nService ──────────────┐
   user types/selects │  lang (signal)                          │
        │             │  translations = computed(ALL[lang()])   │
        ▼             │  components read `tr = computed(() =>   │
   Label model ───────┼─▶   this.i18n.translations())` directly  │
   (Signal Forms,     │  templates render {{ tr().scanner.hint }}│
    model signal)     │  fill() replaces {name}-style placeholders
        │             └──────────────────────────────────────────┘
        ▼
   verdict (computed) ──▶ buildVerdict(n, form, tr) in lib/verdict.ts
                          classify() vs THRESHOLDS[form] (data/thresholds.ts)
        │
        ▼
   VerdictCard renders rows / headline / tips
   save() ──▶ store.saveLabel() ──▶ localStorage 'label-lens:saved'
   NutritionApi.search(q) ──▶ search-a-licious API ──▶ ProductHit[]
```

- **`I18nService`** (`lib/i18n.ts`) is the reactivity backbone. `lang` is a **signal**; `translations` is a **computed** over it; components expose their own `tr = computed(() => this.i18n.translations())` and templates read `tr().…`. `fill(s, vars)` replaces `{name}`-style placeholders. The choice persists to `localStorage['label-lens:lang']` and auto-detects from `navigator.language` on first load. An `effect` keeps `document.documentElement.lang` and `document.title` in sync. There is **no pipe** for translations — if a template reads `tr()` during change detection, it registers the dependency.
- **`buildVerdict(n, form, tr)`** (`lib/verdict.ts`) is the scoring brain. For each of kcal / sugar / salt / satFat it calls `classify(v, band)` against `THRESHOLDS[form]` ("lower is better" → ≤low is green, ≥high is red, else amber). **Fiber is inverted** (`goodWhenHigh=true`: more is better). Overall light = `score = reds*3 + ambers; ≥3 → red, >0 → amber, else green` (fiber never penalizes the overall, only adds a tip). It returns `Verdict { overall, headline, blurb, rows[], tips[] }` with all strings pulled from `tr`.
- **`THRESHOLDS`** (`data/thresholds.ts`) holds the **EU nutrient-profiling** bands, **separate for `solid` vs `liquid`** (liquids have much lower kcal/sugar/salt/fiber bands; satFat is the same for both). This is the single source of truth for what is "good/bad".
- **`ScannerBus`** (`lib/scanner.ts`) is a root `@Injectable` holding a **signal** `request: Prefill | null`. **Foods** and **Saved** call `bus.send({...})` then route to `/scan`; **Label** applies `bus.request()` in its constructor and reacts to new ones via an `effect`. No subscriptions, nothing to leak — the pending prefill is synchronous state.
- **`NutritionApi`** (`lib/nutrition-api.ts`) queries the Open Food Facts **search-a-licious** API (`https://search.openfoodfacts.org/search?q=…&page_size=5&facets=brands`; results under `hits[]`). It normalizes `nutriments` to a `Nutrients` object, **choosing per-100 ml vs per-100 g** (a product is a "liquid" if it has `_100ml` keys or its `quantity` matches a volume), converts kJ→kcal, resolves the API's brand **tag keys** (e.g. `xx:nutella`) to display names via the `brands` facet it requests alongside the search (fallback: slug without the language prefix), rounds to 1 dp, and **retries once on HTTP 503** (`retry({count: 1, delay: 800})`) — failures propagate as errors so the scanner can tell "unreachable" from "empty"; local foods and manual entry keep working without it.
- **`store.ts`** (`lib/store.ts`) is a plain module (not a service) of `localStorage` helpers for saved labels under key `label-lens:saved` (a JSON array): `loadSaved()`, `saveLabel()` (de-dupes by `name`+`form`, unshifts), `removeLabel()`.
- **`data/foods.ts` & `data/myths.ts`** intentionally contain **only the data that is not translatable**: foods = `id, cat, form, n` (the numbers); myths = `id, tag`. **All human-facing text lives in the i18n dictionaries**, keyed by the same `id`. This split is deliberate — see the recipes.

## Change-detection gotchas (Angular 22 zoneless — read before touching reactivity)

Because the app is **zoneless + OnPush by default**, **no zone will schedule a change-detection run for you**. The app copes by making **all reactive UI state signals** that are read in templates/computeds/effects. Rules of thumb:

- **Keep it working:** any state a template displays should be a **signal** (directly, or via a `computed`/`effect`). A signal _write_ from a RxJS subscription, `setTimeout`, or HTTP callback still triggers CD, because the template reads the signal. This is why `Label` mixes RxJS (debounced search) with signals and stays live.
- **The trap:** if you mutate a **plain class field** (non-signal) from a timer/subscription/HTTP and the template reads that field, **the view will not update** in zoneless mode. Fix by (a) making it a signal, or (b) calling `ChangeDetectorRef.markForCheck()` / `ApplicationRef.tick()`.
- RxJS is used sparingly and only where a stream is genuinely the right tool: the 1000 ms search debounce in `Label` (a `Subject` → `debounceTime` + `distinctUntilChanged` + `takeUntilDestroyed`), and the HTTP `Observable` in `NutritionApi`. Prefer signals for component state.
- If you add a **new non-signal reactive source**, re-check the view updates in a browser tab — there is no safety net.

## Commands

```bash
npm ci               # install (packageManager is pinned to npm@11.19.1)
npm start            # = ng serve  → http://localhost:4200  (dev, live reload)
npm run build        # ng build → dist/ (production config by default)
npm run build:pages  # ng build --base-href /LabelLens/ (GitHub Pages subpath)
npm run watch        # ng build --watch --configuration development
npm test             # = ng test → Vitest via @angular/build:unit-test
npm run format       # Prettier write (src + top-level docs)
```

Useful one-offs:

```bash
npx ng build --configuration development   # un-optimized build w/ sourcemaps (see angular.json budgets)
npx ng generate component path/name        # generates a standalone component (uses `app` prefix from angular.json)
npx ng test --include='**/verdict.spec.ts' # run a single spec file
```

There is **no `ng e2e`** configured and no production-only npm script beyond `build:pages`.

## How to make common changes (recipes)

These are the highest-leverage, most error-prone spots. Follow the exact touch-points.

### Add a built-in food

1. `src/app/data/foods.ts` — append to `FOODS`: `{ id: 'kebab', cat: 'protein', form: 'solid', n: { kcal, sugar, salt, satFat, fiber? } }`. (`cat` must be one of the `FoodCat` union; pick a new one only if you add it to the `FoodCat` type **and** to `Translations.foods.cats` in all 6 dicts — otherwise reuse an existing category.)
2. **Every** language dict in `src/app/i18n/*.ts` — add `foods.items['kebab'] = { name, note, tip }`. The displayed name/note/tip come from **i18n, not the data file**. (Missing entries fall back to the `id` / empty string, but always add all 6 so it's fully translated.)
3. Done. `Label`'s autocomplete and the `Foods` view pick it up automatically (they read `FOODS` + `tr.foods.items[id]`).

### Add a myth

1. `src/app/data/myths.ts` — append to `MYTHS`: `{ id: 'sea-salt', tag: 'myth' | 'half' }`.
2. Each i18n dict — add `myths.items['sea-salt'] = { claim, fact }`.
3. Done. The `Myths` view reads `MYTHS` + `tr.myths.items[id]`.

### Add a language

1. Create `src/app/i18n/<code>.ts` exporting `<code>: Translations` (copy `en.ts` as a template; it must satisfy the **entire** `Translations` interface or it's a compile error — that's a feature, it forces completeness). Set `code`, `label` (native name) and `locale` (BCP-47, e.g. `'ja-JP'`) — `locale` drives `Intl.DateTimeFormat` in the Saved view.
2. `src/app/lib/i18n.ts` — add `'<code>'` to the `Lang` union type.
3. `src/app/i18n/index.ts` — add `<code>` to the `ALL` record.
4. Done — the switcher (`LANGUAGES`) and language list derive from `ALL`, so it appears automatically.

### Change what counts as "good/bad" (the thresholds)

Edit the bands in `src/app/data/thresholds.ts` (`THRESHOLDS[form]`). Remember the **direction rule**: kcal/sugar/salt/satFat are "lower is better" (`{low, high}` = green up to `low`, red at/above `high`); **fiber is inverted** (more is better). Separate `solid` and `liquid` bands exist on purpose. The `kcal` comments map the kcal to its kJ origin (EU profiling model) — keep them in sync if you convert.

### Add a new user-facing string

1. `src/app/lib/i18n.ts` — add the key to the `Translations` interface in the right section (this makes it required in every dict → compile error until all 6 are filled).
2. All 6 dicts in `src/app/i18n/*.ts` — add the value. Use `{placeholder}` tokens for interpolation and render with `fill()`.

## Conventions to match the existing code

- **Standalone components**, `imports: [...]`, `templateUrl`/`styleUrl` (singular, modern). No `@NgModule`.
- **File naming is flat**: `label.ts/.html/.css`, `foods.ts/...`, `saved.ts/...` (not `*.component.ts`). New files follow the nearest neighbor.
- **Read-only reactive state** is declared `readonly` as signals/computeds; user event handlers call `.set(...)` / `.update(...)`. Mutations stay in the component; pure logic lives in `lib/`.
- **RxJS is used sparingly** and only where a stream is genuinely the right tool (search debounce in `Label`, the HTTP call in `NutritionApi`). Prefer signals for component state.
- **No `ChangeDetectionStrategy` is set** anywhere (relies on the Angular 22 `OnPush` default). Don't add `Eager` without a reason.
- **Prettier** (`100` cols, single quotes) is the source of truth for formatting — run it rather than hand-aligning.
- **Update this file and `CHANGELOG.md` in the same change** when architecture or behaviour changes.

## Quick "where is X?" index

- **Traffic-light color / scoring logic** → `lib/verdict.ts` (`classify`, `buildVerdict`).
- **What a "good" value is** → `data/thresholds.ts` (`THRESHOLDS`).
- **All translatable text** → `i18n/*.ts` (typed by `Translations` in `lib/i18n.ts`).
- **Language switching + i18n runtime** → `lib/i18n.ts` (`I18nService`, `fill`).
- **Product name autocomplete / search-a-licious API** → `lib/nutrition-api.ts` + the search pipeline in `label/label.ts` (`updateSuggestions`). Live API recon notes: `docs/search-a-licious-recon.md`.
- **"Open in scanner" from Foods/Saved** → `lib/scanner.ts` (`ScannerBus`).
- **Saving / persistence** → `lib/store.ts` (localStorage `label-lens:saved`); language key is `label-lens:lang`.
- **Routes** → `app.routes.ts` (lazy-loaded, hash-based). **Providers** → `app.config.ts`. **App shell / nav** → `app.ts` + `app.html`.
- **Design tokens / colors** → `src/styles.css` (CSS custom properties).
- **How this project was built (AI-first)** → `docs/AI-WORKFLOW.md`. **Personalization (roadmap, not implemented)** → `docs/personalization-scope.md`.
