# LabelLens — Architecture Guide (for fast reasoning)

This is the working map of the codebase. Read this before editing; the "How to change X" recipes near the bottom are the fastest way to make common modifications safely.

## What LabelLens is

A mobile-first Angular web app that turns a food nutrition label into a **plain-language verdict** (traffic lights: green / amber / red), with four views:

1. **Scan** (`/scan`, the default route) — the label scanner. Type a product name to get auto-suggestions (built-in list + Open Food Facts), or enter values manually (per 100 g, or per 100 ml for drinks). Produces a verdict you can save.
2. **Foods** (`/foods`) — a searchable/categorizable database of well-known foods with typical values; each opens in the scanner.
3. **Myths** (`/myths`) — 12 "myth vs fact" cards with `myth` / `half-true` tags.
4. **Saved** (`/saved`) — labels the user saved, persisted in `localStorage`; can re-open in the scanner or export JSON.

Fully **localized** into 6 languages: `en`, `uk`, `es`, `fr`, `de`, `pl`. There is **no backend** — it is a static app; the only external dependency is the Open Food Facts search API, and every feature degrades gracefully when it is unreachable or the user enters values manually.

## Tech stack & the non-obvious bits

- **Angular 22** (`@angular/core ^22.1.0`), built with the `@angular/build:application` builder (esbuild/Vite based — not webpack).
- **TypeScript `~6.0.2`** (TS 6.0 is the minimum for Angular 22).
- **Zoneless change detection is the default** in Angular 22. `package.json` has **no `zone.js`** and `app.config.ts` registers **no zone provider** — so the app runs zoneless and its components are **`OnPush` by default**. This is load-bearing: see "Change-detection gotchas" below.
- **HTTP is fetch-backed** by default (`provideHttpClient()`). `NutritionApi` uses `HttpClient.get`. (Upload *progress* would need `provideHttpClient(withXhr)`; there is none here.)
- **Standalone components only.** There is **no `app.module.ts` / `NgModule`** for the app. `main.ts` calls `bootstrapApplication(App, appConfig)`. Every feature is a standalone component with `imports: [...]`.
- **Router uses hash location** (`provideRouter(routes, withHashLocation())`) — deep links look like `http://host/#/foods`.
- **Testing: Vitest** via `@angular/build:unit-test` (`ng test`), **not Karma**. ⚠️ There are **currently zero `*.spec.ts` files**, so `ng test` runs but finds no tests. `tsconfig.spec.json` is already set up (`vitest/globals`) for when tests are added.
- **Prettier**: `printWidth: 100`, `singleQuote: true`, Angular parser for `.html`.

### TypeScript strictness (correcting a common assumption)
`tsconfig.json` does **not** set `strict: true`. It sets these strict-*family* flags, which still catch a lot:
`noImplicitOverride`, `noPropertyAccessFromIndexSignature`, `noImplicitReturns`, `noFallthroughCasesInSwitch`, `isolatedModules`, plus Angular's `strictInjectionParameters` and `strictInputAccessModifiers`. Don't assume full strictness.

## Repository layout (accurate)

```
label-lens/
├── angular.json            # build=application, serve=dev-server, test=unit-test(Vitest)
├── package.json            # Angular 22, TS ~6.0, vitest, prettier; packageManager npm@11
├── tsconfig.json           # base compiler options (no `strict:true`)
├── tsconfig.app.json       # builds src/**, excludes *.spec.ts
├── tsconfig.spec.json      # test config; types: vitest/globals
├── .prettierrc             # 100 cols, single quotes, angular html parser
├── public/
│   └── favicon.ico         # the only public asset
└── src/
    ├── index.html          # app shell markup (<app-root>)
    ├── main.ts             # bootstrapApplication(App, appConfig)
    ├── styles.css          # global styles + CSS custom properties (design tokens)
    └── app/
        ├── app.ts          # Root standalone component: shell (topbar, nav, <router-outlet>, bottombar)
        ├── app.html/.css   # layout + language switcher
        ├── app.routes.ts   # '', 'scan', 'foods', 'myths', 'saved', '**'
        ├── app.config.ts   # providers (see below)
        ├── label/          # VIEW: scanner (label.ts/.html/.css)
        ├── foods/          # VIEW: food database
        ├── myths/          # VIEW: myth cards
        ├── saved/          # VIEW: saved labels
        ├── lib/            # THE ENGINE (framework-ish, mostly UI-independent)
        │   ├── i18n.ts      # I18nService + TPipe + Translations type + fill()
        │   ├── scanner.ts   # ScannerBus (Subject-based cross-view prefill)
        │   ├── nutrition-api.ts # search-a-licious API client (product search)
        │   ├── verdict.ts   # buildVerdict() + classify() — the scoring brain
        │   └── store.ts     # localStorage persistence for saved labels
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
        ▼             │  t(key, vars) → TPipe ('x' | t)         │
   Label signals ────▶│                                        │
   (name, form,       │         ┌──────────────────────────┐    │
    kcal, sugar, ...) │         │   buildVerdict(n, form,  )│◀───┘
        │             │         │   tr)  in lib/verdict.ts │
        │             │         │  classify() vs THRESHOLDS│
        ▼             │         └──────────────┬───────────┘
   verdict (computed) │                        │
        │             │   ┌────────────────────▼───────────┐
        └─────────────┼──▶│   THRESHOLDS[form]  (data/     │
                      │   │   thresholds.ts: solid|liquid)  │
                      │   └─────────────────────────────────┘
   save() ──▶ store.saveLabel() ──▶ localStorage 'label-lens:saved'
   NutritionApi.search(q) ──▶ search-a-licious API ──▶ ProductHit[]
```

- **`I18nService`** (`lib/i18n.ts`) is the reactivity backbone. `lang` is a **signal**; `translations` is a **computed** over it; `TPipe` (`{{ 'scanner.hint' | t }}`) is a **non-pure pipe** that calls `t()`, which reads `lang()` so templates register a dependency. `fill(s, vars)` replaces `{name}`-style placeholders. The choice persists to `localStorage['label-lens:lang']` and auto-detects from `navigator.language` on first load.
- **`buildVerdict(n, form, tr)`** (`lib/verdict.ts`) is the scoring brain. For each of kcal / sugar / salt / satFat it calls `classify(v, band)` against `THRESHOLDS[form]` ("lower is better" → ≤low is green, ≥high is red, else amber). **Fiber is inverted** (`goodWhenHigh=true`: more is better). Overall light = `score = reds*3 + ambers; ≥3 → red, >0 → amber, else green` (fiber never penalizes the overall, only adds a tip). It returns `Verdict { overall, headline, blurb, rows[], tips[] }` with all strings pulled from `tr`.
- **`THRESHOLDS`** (`data/thresholds.ts`) holds the **EU nutrient-profiling** bands, **separate for `solid` vs `liquid`** (liquids have much lower kcal/sugar/salt/fiber bands; satFat is the same for both). This is the single source of truth for what is "good/bad".
- **`ScannerBus`** (`lib/scanner.ts`) is a root `@Injectable` wrapping a `Subject<Prefill>`. **Foods** and **Saved** call `bus.send({...})` then route to `/scan`; **Label** applies `bus.last` on init and subscribes to `bus.changes$()`. This is the one deliberate **RxJS** usage — it is a fire-and-forget cross-view event, not view state.
- **`NutritionApi`** (`lib/nutrition-api.ts`) queries the Open Food Facts **search-a-licious** API (`https://search.openfoodfacts.org/search?q=…&page_size=5`; results under `hits[]`). It normalizes `nutriments` to a `Nutrients` object, **choosing per-100 ml vs per-100 g** (a product is a "liquid" if it has `_100ml` keys or its `quantity` matches a volume), converts kJ→kcal, resolves the API's brand **tag keys** (e.g. `xx:nutella`) to display names via the `brands` facet it requests alongside the search (fallback: slug without the language prefix), rounds to 1 dp, and **retries once on HTTP 503** (`retry({count:1})`) — failures propagate as errors so the scanner can tell "unreachable" from "empty"; local foods and manual entry keep working without it.
- **`store.ts`** (`lib/store.ts`) is a plain module (not a service) of `localStorage` helpers for saved labels under key `label-lens:saved` (a JSON array). `saveLabel` de-dupes by `name`+`form` and unshifts.
- **`data/foods.ts` & `data/myths.ts`** intentionally contain **only the data that is not translatable**: foods = `id, cat, form, n` (the numbers); myths = `id, tag`. **All human-facing text lives in the i18n dictionaries**, keyed by the same `id`. This split is deliberate — see the recipes.

## Change-detection gotchas (Angular 22 zoneless — read before touching reactivity)

Because the app is **zoneless + OnPush by default**, **no zone will schedule a change-detection run for you**. The app copes by making **all reactive UI state signals** that are read in templates/computeds/effects. Rules of thumb:

- **Keep it working:** any state a template displays should be a **signal** (directly, or via a `computed`/`effect`). A signal *write* from a RxJS subscription, `setTimeout`, or HTTP callback still triggers CD, because the template reads the signal. This is why `Label` mixes RxJS (debounced search) with signals and stays live.
- **The trap:** if you mutate a **plain class field** (non-signal) from a timer/subscription/HTTP and the template reads that field, **the view will not update** in zoneless mode. Fix by (a) making it a signal, or (b) calling `ChangeDetectorRef.markForCheck()` / `ApplicationRef.tick()`.
- **`TPipe` is `pure: false`** on purpose so a `lang` change re-renders the string; but it still only re-runs when CD visits the view (triggered by the underlying `lang` signal). Don't "simplify" it to `pure: true`.
- If you add a **new non-signal reactive source**, re-check the view updates in a browser tab — there is no safety net.

## Commands

```bash
npm install          # install (packageManager is pinned to npm@11.19.1)
npm start            # = ng serve  → http://localhost:4200  (dev, live reload)
npm run build        # ng build → dist/ (production config by default)
npm run watch        # ng build --watch --configuration development
npm test             # = ng test → Vitest via @angular/build:unit-test (no *.spec.ts exist yet)
```

Useful one-offs:

```bash
npx ng build --configuration development   # un-optimized build w/ sourcemaps (see angular.json budgets)
npx ng generate component path/name        # generates a standalone component (uses `app` prefix from angular.json)
npx prettier --write 'src/**/*.ts' 'src/**/*.html'
```

There is **no `ng e2e`** configured and no production-only npm script.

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
2. All 6 dicts in `src/app/i18n/*.ts` — add the value. Use `{placeholder}` tokens for interpolation and render with `fill()`/`t(key, {…})`.

## Conventions to match the existing code

- **Standalone components**, `imports: [CommonModule, TPipe, …]`, `templateUrl`/`styleUrl` (singular, modern). No `@NgModule`.
- **File naming is flat**: `label.ts/.html/.css`, `foods.ts/...`, `saved.ts/...` (not `*.component.ts`). New files follow the nearest neighbor.
- **Read-only reactive state** is declared `readonly` as signals/computeds; user event handlers call `.set(...)`. Mutations stay in the component; pure logic lives in `lib/`.
- **RxJS is used sparingly** and only where a stream is genuinely the right tool (search debounce in `Label`, the `ScannerBus` event). Prefer signals for component state.
- **No `ChangeDetectionStrategy` is set** anywhere (relies on the Angular 22 `OnPush` default). Don't add `Eager` without a reason.
- **Prettier** (`100` cols, single quotes) is the source of truth for formatting — run it rather than hand-aligning.

## Quick "where is X?" index

- **Traffic-light color / scoring logic** → `lib/verdict.ts` (`classify`, `buildVerdict`).
- **What a "good" value is** → `data/thresholds.ts` (`THRESHOLDS`).
- **All translatable text** → `i18n/*.ts` (typed by `Translations` in `lib/i18n.ts`).
- **Language switching + i18n runtime** → `lib/i18n.ts` (`I18nService`, `TPipe`, `fill`).
- **Product name autocomplete / search-a-licious API** → `lib/nutrition-api.ts` + the search pipeline in `label/label.ts` (`updateSuggestions`). Live API recon notes: `docs/search-a-licious-recon.md`.
- **"Open in scanner" from Foods/Saved** → `lib/scanner.ts` (`ScannerBus`).
- **Saving / persistence** → `lib/store.ts` (localStorage `label-lens:saved`); language key is `label-lens:lang`.
- **Routes** → `app.routes.ts` (hash-based). **Providers** → `app.config.ts`. **App shell / nav** → `app.ts` + `app.html`.
- **Design tokens / colors** → `src/styles.css` (CSS custom properties).
