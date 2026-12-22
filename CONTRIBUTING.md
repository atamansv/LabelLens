# Contributing to LabelLens

Thank you for your interest in contributing! This is a small, static, offline-first Angular app — no backend, no secrets, no deployment pipeline to worry about. The main things to respect are the architecture conventions and the six-language i18n contract (see [AGENTS.md](AGENTS.md)).

## Code of Conduct

This project follows the [Code of Conduct](CODE_OF_CONDUCT.md) (Contributor Covenant v2.1). By participating, you agree to uphold it.

## How can I contribute?

### Reporting bugs

Search existing issues first. Then open an issue with a clear title, steps to reproduce, expected vs actual behaviour, and your environment (OS, browser, Node.js version). Note whether the bug involves the Open Food Facts search or happens fully offline.

### Suggesting features

Open an issue with the problem you're trying to solve and a concrete proposal. Keep the project principles in mind: deterministic verdicts (no LLM in the scoring path), offline-first, no backend, six languages.

### Submitting pull requests

1. Fork the repository and create a branch from `main`.
2. Follow the development setup and guidelines below.
3. Add or update tests for behaviour changes.
4. Update `AGENTS.md` / `CHANGELOG.md` if architecture or behaviour changed.
5. Open a PR using the template — CI (format, build, test) must pass.

## Development setup

### Prerequisites

- Node.js `^22.22.3`, `^24.15.0`, or `>=26.0.0` (see `engines` in `package.json`)
- `packageManager` is pinned to `npm@11.19.1`

### Installation

```bash
git clone https://github.com/atamansv/LabelLens.git
cd LabelLens
npm ci
```

### Running the application

```bash
npm start
```

Visit `http://localhost:4200/`. Routing is hash-based (`/#/foods`, etc.).

## Development guidelines

### Code style

- Follow the conventions in [AGENTS.md](AGENTS.md) — it is the source of truth, not the generic Angular styleguide alone.
- **Standalone components only**, flat file naming: `label.ts/.html/.css` (not `*.component.ts`), `templateUrl` / `styleUrl` (singular).
- **No `ChangeDetectionStrategy`** — Angular 22 defaults to OnPush + zoneless. Keep reactive state in signals; plain mutable fields read by templates will not re-render.
- **TypeScript `strict: true`** is enabled.
- **Prettier** (`printWidth: 100`, single quotes) is the source of truth — run `npm run format`, never hand-align.
- **RxJS sparingly**: search debounce and the HTTP call only. Signals for state.
- **i18n**: every user-facing string goes into all six dictionaries (`src/app/i18n/*.ts`), typed by the `Translations` interface in `src/app/lib/i18n.ts`. A missing key is a compile error — that's intentional.
- **The verdict is deterministic.** Scoring changes go through `src/app/data/thresholds.ts` and `src/app/lib/verdict.ts` only, with specs in `verdict.spec.ts`.

### Testing

```bash
npm test                                    # all specs
npm test -- --include='**/verdict.spec.ts'  # a single file
```

There is no e2e runner. Always check the affected views in a real browser before opening a PR — zoneless mode has no change-detection safety net.

### Building

```bash
npm run build        # production build → dist/
npm run build:pages  # same, with --base-href /LabelLens/ (GitHub Pages)
```

## Documentation

Update `README.md` for major changes, `CHANGELOG.md` under `[Unreleased]`, and `AGENTS.md` whenever architecture or a change recipe changes. Docs that contradict the code are bugs.

## Commit messages

Follow [Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `docs:`, `style:`, `refactor:`, `test:`, `chore:`. Write the _why_ in the body when the change is non-obvious.

## Project structure

```
LabelLens/
├── src/
│   ├── app/
│   │   ├── label/    # Scanner view (Signal Forms) + VerdictCard
│   │   ├── foods/    # Food database view
│   │   ├── myths/    # Myth vs fact view
│   │   ├── saved/    # Saved labels view
│   │   ├── lib/      # Engine: i18n, scanner, nutrition-api, verdict, store
│   │   ├── data/     # thresholds, foods (numbers), myths (ids)
│   │   └── i18n/     # en/uk/es/fr/de/pl dictionaries
│   └── index.html, main.ts, styles.css
├── docs/             # Design docs (incl. AI-WORKFLOW.md)
└── .github/workflows/# CI + GitHub Pages deploy
```

## License

By contributing, you agree that your contributions will be licensed under the [MIT License](LICENSE).
