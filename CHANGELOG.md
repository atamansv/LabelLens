# Changelog

All notable changes to **LabelLens** are documented in this file. The format is loosely based on [Keep a Changelog](https://keepachangelog.com/) and the project follows [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Changed
- **Migrated product search to the Open Food Facts [search-a-licious API](https://search.openfoodfacts.org/docs)**
  (`lib/nutrition-api.ts`): now calls `https://search.openfoodfacts.org/search?q=…&page_size=5`
  instead of the legacy `world.openfoodfacts.org/cgi/search.pl` CGI. Results are read from the new
  `hits[]` envelope (was `products[]`). The new API returns `brands` as **tag keys** (e.g.
  `xx:nutella`), so the client now requests `facets=brands` and resolves each tag to its display
  name from the facet items (falling back to the slug with the language prefix stripped), keeping
  the public `ProductHit` shape unchanged. No consumer code changed; the single retry on HTTP 503
  and graceful degradation still apply. Migration notes:
  `docs/search-a-licious-migration-plan.md` and `docs/search-a-licious-recon.md`.

### Fixed
- `label.spec.ts`: the "searches for suggestions" test advanced fake time by 300 ms while the
  component debounces name input by 1000 ms, so it never saw the search request (pre-existing
  failure since the debounce was slowed in b68ac93). It now advances past the real debounce.

## [0.1.0]

Initial implementation of the LabelLens food-label analyzer.

### Added
- **Scan view** (`/scan`, default route): a label scanner with auto-complete — typed product names suggest matches from the built-in food list **and** the Open Food Facts API; manual entry of energy/sugar/salt/saturated-fat/fiber; a live, plain-language verdict; and save/reset actions.
- **Traffic-light verdict engine** (`lib/verdict.ts`): classifies each nutrient against the **EU nutrient-profiling** bands (`data/thresholds.ts`), with separate bands for solids vs liquids, an inverted fiber band, and an overall green/amber/red call plus tailored tips.
- **Foods view** (`/foods`): searchable, category-filtered database of 29 typical foods (`data/foods.ts`), each showing its verdict and a "better swap" tip; one click opens it in the scanner.
- **Myths view** (`/myths`): 12 "myth vs fact" cards (`data/myths.ts`) tagged `myth` or `half-true`.
- **Saved view** (`/saved`): user-saved labels persisted in `localStorage`, with localized dates, re-open-in-scanner, delete, and JSON export.
- **Internationalization** (`i18n/` + `lib/i18n.ts`): a signal-driven `I18nService` with a non-pure `t` pipe, `{placeholder}` interpolation via `fill()`, browser-language auto-detect, and full translations for **en, uk, es, fr, de, pl**. Switching language re-renders the whole app instantly.
- **Cross-view prefill** (`lib/scanner.ts`): a `ScannerBus` that lets Foods/Saved push a product into the scanner and route to `/scan`.
- **Open Food Facts client** (`lib/nutrition-api.ts`): product search with per-100 g / per-100 ml normalization, kJ→kcal conversion, one retry on HTTP 503, and graceful degradation to manual entry on failure.
- **App shell** (`app.ts`): responsive top bar + bottom navigation, router outlet, and a language switcher; **hash-based routing**.
- **Tooling**: Angular 22 (zoneless + OnPush by default), TypeScript `~6.0.2`, the `@angular/build` application builder, Vitest via `@angular/build:unit-test`, and Prettier.

### Notes / current state
- **No unit tests** exist yet (`ng test` is configured but finds no `*.spec.ts`).
- **No backend / no service worker** — the app is fully static; the only runtime network call is the Open Food Facts search, and every feature works without it.
- `package.json` version is `0.0.0` (unreleased); this is the first documented release of the feature set above.

---

<sub>Earlier entries in this file (a "0.1.0 — 2024-10-01" release and placeholder `yourusername` release links) were auto-generated template boilerplate that did not reflect the actual project and have been replaced by the accurate record above.</sub>
