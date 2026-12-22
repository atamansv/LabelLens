# Changelog

All notable changes to **LabelLens** are documented in this file. The format is based on [Keep a Changelog](https://keepachangelog.com/) and the project follows [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [1.0.0] — 2026-12-22

First public release. The feature set from 0.1.0, hardened with a test suite, strict TypeScript, lazy-loaded views, and a migration of product search to the Open Food Facts search-a-licious API.

### Added

- **Unit tests** — 42 Vitest specs in 5 files covering `verdict` (classification and overall scoring), `i18n` (`fill()`, language detection, switching), `nutrition-api` (hits envelope, brand-tag resolution, kJ→kcal, liquid detection, 503 retry), `store` (save/de-dupe/remove), and the `Label` scanner (Signal Forms, debounce timing).
- **CI & Pages deploy** — `.github/workflows/ci.yml` (Prettier check, build, tests) and `deploy.yml` (GitHub Pages, built with `npm run build:pages`).
- **GitHub hygiene** — issue/PR templates, `CODE_OF_CONDUCT.md`, MIT `LICENSE`, Open Graph meta in `index.html`, `package.json` metadata (`description`, `license`, `repository`, `homepage`, `engines`).
- **docs/AI-WORKFLOW.md** — how the project was built AI-first, human-owned, with the contracts and guardrails that make the claim auditable.

### Changed

- **Migrated product search to the Open Food Facts [search-a-licious API](https://search.openfoodfacts.org/docs)**
  (`lib/nutrition-api.ts`): now calls `https://search.openfoodfacts.org/search?q=…&page_size=5&facets=brands`
  instead of the legacy `world.openfoodfacts.org/cgi/search.pl` CGI. Results are read from the new
  `hits[]` envelope (was `products[]`). The new API returns `brands` as **tag keys** (e.g.
  `xx:nutella`), so the client now requests `facets=brands` and resolves each tag to its display
  name from the facet items (falling back to the slug with the language prefix stripped), keeping
  the public `ProductHit` shape unchanged. No consumer code changed; the single retry on HTTP 503
  (with an 800 ms delay) and graceful degradation still apply. Migration notes:
  `docs/search-a-licious-migration-plan.md` and `docs/search-a-licious-recon.md`.
- **TypeScript `strict: true`** enabled (previously only strict-family flags).
- **Scanner form migrated to Signal Forms** (`form()` / `formField` from `@angular/forms/signals`); the search debounce was slowed to 1000 ms and the corresponding spec updated to match.
- **Lazy-loaded views** — all four routes use `loadComponent`; the verdict rendering was extracted into a shared `VerdictCard` component.
- **ScannerBus is signal-based** (a `request` signal + `effect`), replacing the previous `Subject`-based cross-view handoff.
- **i18n without a pipe** — components read a typed `translations` `computed` directly instead of an impure `TPipe`; language changes re-render via the `lang` signal and a `setDocumentLang` effect.
- **Food database** now lists 30 foods (was 29).
- **Documentation synced with the code** — README, AGENTS.md and CONTRIBUTING.md rewritten to match the actual architecture, versions, and conventions.

### Fixed

- `label.spec.ts`: the "searches for suggestions" test advanced fake time by 300 ms while the component debounces name input by 1000 ms, so it never saw the search request (pre-existing failure since the debounce was slowed). It now advances past the real debounce.

## [0.1.0]

Initial implementation of the LabelLens food-label analyzer.

### Added

- **Scan view** (`/scan`, default route): a label scanner with auto-complete — typed product names suggest matches from the built-in food list **and** the Open Food Facts API; manual entry of energy/sugar/salt/saturated-fat/fiber; a live, plain-language verdict; and save/reset actions.
- **Traffic-light verdict engine** (`lib/verdict.ts`): classifies each nutrient against the **EU nutrient-profiling** bands (`data/thresholds.ts`), with separate bands for solids vs liquids, an inverted fiber band, and an overall green/amber/red call plus tailored tips.
- **Foods view** (`/foods`): searchable, category-filtered database of typical foods (`data/foods.ts`), each showing its verdict and a "better swap" tip; one click opens it in the scanner.
- **Myths view** (`/myths`): 12 "myth vs fact" cards (`data/myths.ts`) tagged `myth` or `half-true`.
- **Saved view** (`/saved`): user-saved labels persisted in `localStorage`, with localized dates, re-open-in-scanner, delete, and JSON export.
- **Internationalization** (`i18n/` + `lib/i18n.ts`): a signal-driven `I18nService`, `{placeholder}` interpolation via `fill()`, browser-language auto-detect, and full translations for **en, uk, es, fr, de, pl**. Switching language re-renders the whole app instantly.
- **Cross-view prefill** (`lib/scanner.ts`): a `ScannerBus` that lets Foods/Saved push a product into the scanner and route to `/scan`.
- **Open Food Facts client** (`lib/nutrition-api.ts`): product search with per-100 g / per-100 ml normalization, kJ→kcal conversion, one retry on HTTP 503, and graceful degradation to manual entry on failure.
- **App shell** (`app.ts`): responsive top bar + bottom navigation, router outlet, and a language switcher; **hash-based routing**.
- **Tooling**: Angular 22 (zoneless + OnPush by default), TypeScript 6, the `@angular/build` application builder, Vitest via `@angular/build:unit-test`, and Prettier.

### Notes / current state

- No unit tests at this point (`ng test` was configured but found no `*.spec.ts`) — superseded by the 42-test suite in 1.0.0.
- **No backend / no service worker** — the app is fully static; the only runtime network call is the Open Food Facts search, and every feature works without it.
- `package.json` version was `0.0.0` (unreleased) at this stage.

[Unreleased]: https://github.com/atamansv/LabelLens/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/atamansv/LabelLens/releases/tag/v1.0.0
