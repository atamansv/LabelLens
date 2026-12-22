# LabelLens

An Angular web app that turns a food nutrition label into a **plain-language verdict** — traffic-light ratings (green / amber / red) for energy, sugar, salt, saturated fat and fiber, written so a non-expert can understand them. It works fully offline and in six languages; the only optional network call is a product search against Open Food Facts.

[![CI](https://github.com/atamansv/LabelLens/actions/workflows/ci.yml/badge.svg)](https://github.com/atamansv/LabelLens/actions/workflows/ci.yml)
[![Angular 22](https://img.shields.io/badge/Angular-22-DD0139?style=flat&logo=angular)](https://angular.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

**▶ Live demo: <https://atamansv.github.io/LabelLens/>**

> ⚠️ **Educational only, not medical advice.** Values are typical averages based on the EU nutrient-profiling model / WHO guidance — always check the actual label.

## Why this exists

Nutrition labels are dense, jargon-heavy, and hard to judge at a glance — especially when the numbers are per 100 g and the product in your hand is a 40 g bar. LabelLens answers one question in plain language: _is this a good choice, and what should I watch out for?_ The verdict is **deterministic**: the same numbers always produce the same lights, from a published set of thresholds — no LLM, no black box, no backend.

## What it does

- **Scan** (`/#/scan`) — type a product name to get auto-suggestions (built-in list + Open Food Facts search), or enter energy / sugar / salt / saturated fat / fiber manually, per 100 g or per 100 ml. Get a live traffic-light verdict you can save.
- **Foods** (`/#/foods`) — a searchable, category-filtered database of 30 well-known foods with typical values and a "better swap" tip; one click opens a food in the scanner.
- **Myths** (`/#/myths`) — 12 "myth vs fact" cards, tagged `myth` or `half-true`.
- **Saved** (`/#/saved`) — labels you saved, persisted in `localStorage`; re-open them in the scanner or export JSON.

Everything is localized into **en, uk, es, fr, de, pl**, and language switching is instant and persisted. There is **no service worker** and the app is fully static — if Open Food Facts is unreachable, manual entry and the built-in list keep working.

## Highlights

- **Angular 22, zoneless + OnPush by default** — no `zone.js`; all reactive state is signals (`signal` / `computed` / `effect`).
- **Signal Forms** for the scanner (`form()` from `@angular/forms/signals`).
- **TypeScript `strict`** — and a typed `Translations` interface that makes a missing translation key a compile error.
- **Lazy-loaded views** (`loadComponent`) and a shared `VerdictCard` component.
- **42 unit tests** (Vitest via `@angular/build:unit-test`) covering the verdict engine, i18n, the Open Food Facts client, storage, and the scanner.
- **Built AI-first, human-owned** — see [docs/AI-WORKFLOW.md](docs/AI-WORKFLOW.md) and the architecture contract in [AGENTS.md](AGENTS.md).

## Quick Start

### Prerequisites

- Node.js `^22.22.3`, `^24.15.0`, or `>=26.0.0` (see `engines` in `package.json`)
- The repo pins `packageManager: npm@11.19.1` — `npm ci` will use it

### Installation

```bash
git clone https://github.com/atamansv/LabelLens.git
cd LabelLens
npm ci
```

### Development Server

```bash
npm start   # = ng serve
```

Then open `http://localhost:4200/`. The app reloads on changes. Routing is hash-based, so deep links look like `http://localhost:4200/#/foods` — which also makes the production build deployable to any static host with no rewrite rules.

### Build for Production

```bash
npm run build
```

Creates an optimized production build in `dist/` (AOT, minification, tree-shaking, output hashing, size budgets in `angular.json`).

To build for GitHub Pages (served from the `/LabelLens/` subpath), use:

```bash
npm run build:pages
```

### Running Tests

```bash
npm test          # all specs (Vitest)
npm test -- --include='**/verdict.spec.ts'   # a single file
```

## Project Structure

```
LabelLens/
├── src/
│   ├── index.html          # App shell markup (<app-root>)
│   ├── main.ts             # bootstrapApplication(App, appConfig)
│   ├── styles.css          # Global styles + design tokens (CSS custom properties)
│   └── app/
│       ├── app.ts/.html/.css   # Root shell: nav, <router-outlet>, language switcher
│       ├── app.routes.ts       # 'scan', 'foods', 'myths', 'saved' (lazy, hash routing)
│       ├── app.config.ts       # Providers (zoneless by default — no zone.js)
│       ├── label/              # VIEW: the label scanner (Signal Forms) + verdict-card
│       ├── foods/              # VIEW: food database
│       ├── myths/              # VIEW: myth vs fact cards
│       ├── saved/              # VIEW: saved labels
│       ├── lib/                # Engine: i18n, scanner bus, nutrition-api, verdict, store
│       ├── data/               # thresholds, foods (numbers only), myths (ids only)
│       └── i18n/               # en/uk/es/fr/de/pl translation dictionaries
├── docs/                       # Design docs + how this project was built AI-first
├── .github/workflows/          # CI (format, build, test) + GitHub Pages deploy
├── AGENTS.md                   # Architecture guide + change recipes (for humans and AI agents)
├── CHANGELOG.md
└── CONTRIBUTING.md
```

The four `label/`, `foods/`, `myths/`, `saved/` folders are **views** (standalone components, lazy-loaded), not a `components/` library. Human-facing text lives in `i18n/`; only the _data_ (food numbers, myth ids) lives in `data/`. See [AGENTS.md](AGENTS.md) for how these connect.

## Common Commands

| Command                | Description                                                    |
| ---------------------- | -------------------------------------------------------------- |
| `npm start`            | Development server (http://localhost:4200)                     |
| `npm run build`        | Production build → `dist/`                                     |
| `npm run build:pages`  | Production build with `--base-href /LabelLens/` (GitHub Pages) |
| `npm run watch`        | Development build, watch mode                                  |
| `npm test`             | Vitest unit tests (`@angular/build:unit-test`)                 |
| `npm run format`       | Format sources with Prettier                                   |
| `npm run format:check` | Verify formatting of sources and top-level docs                |

## Configuration

- **Angular CLI**: `angular.json`
- **TypeScript**: `tsconfig.json` (base, `strict: true`) / `tsconfig.app.json` (build) / `tsconfig.spec.json` (tests)
- **Code formatting**: `.prettierrc` (100 cols, single quotes, Angular HTML parser)
- **No environment files** — the app is fully static and reads no `.env` / `src/environments/`

## Development Tips

1. **Follow the flat naming convention** — feature files are `label.ts/.html/.css`, `foods.ts/…`, `saved.ts/…` (not `*.component.ts`). Match the nearest neighbor when generating:
   ```bash
   npx ng generate component app/some-view
   ```
2. **Prefer signals for state.** The app is zoneless + `OnPush` by default, so keep reactive UI state as signals; there is no zone to schedule change detection for you (see AGENTS.md, "Change-detection gotchas"). RxJS is reserved for true streams — the search debounce in `label.ts` and the `ScannerBus` handoff.
3. **Keep i18n complete.** Human-facing text lives in the six dictionaries under `i18n/` and is type-checked against the `Translations` interface, so a missing key is a compile error. Add every new user-facing string to all six.
4. **Change the verdict by editing `data/thresholds.ts`.** The green/amber/red cut-offs (`THRESHOLDS`) are the single source of truth; remember kcal/sugar/salt/sat-fat are "lower is better" while fiber is inverted.
5. **Update `AGENTS.md` and `CHANGELOG.md` in the same change** when architecture or behaviour changes — they are part of the contract, not an afterthought.

## Built AI-first

LabelLens was developed with AI as the pair programmer and the human as the architect, reviewer, and owner of every decision. The repo makes that auditable: [`AGENTS.md`](AGENTS.md) is the contract the AI works from, [`docs/AI-WORKFLOW.md`](docs/AI-WORKFLOW.md) describes the workflow honestly, and design docs precede code (see the Open Food Facts migration in `docs/`). The verdict engine itself stays fully deterministic — no LLM in the scoring path.

## Roadmap

- **Personalization** — a profile (goal + daily budgets + serving size) that adds _context_ to a verdict without changing its objective classification. Scoped in [`docs/personalization-scope.md`](docs/personalization-scope.md) — **not implemented yet**.

## Documentation

- [AGENTS.md](AGENTS.md) — Architecture guide + change recipes
- [docs/AI-WORKFLOW.md](docs/AI-WORKFLOW.md) — How this project was built AI-first
- [docs/personalization-scope.md](docs/personalization-scope.md) — Personalization design (roadmap)
- [docs/search-a-licious-migration-plan.md](docs/search-a-licious-migration-plan.md) + [docs/search-a-licious-recon.md](docs/search-a-licious-recon.md) — Open Food Facts search migration (implemented)
- [CHANGELOG.md](CHANGELOG.md) — Release history
- [CONTRIBUTING.md](CONTRIBUTING.md) — Contribution guidelines
- [Angular Documentation](https://angular.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/)

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). In short: branch from `main`, run `npm run build` and `npm test` (and `npm run format` if you touched formatting), check the app in a browser (zoneless mode has no CD safety net), and open a pull request.

## License

[MIT](LICENSE) © 2026 Serhii Atamaniuk.
