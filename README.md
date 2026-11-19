# LabelLens

An Angular web app that turns a food nutrition label into a **plain-language verdict** — traffic-light ratings (green / amber / red) for energy, sugar, salt, saturated fat and fiber, written so a non-expert can understand them. It works fully offline and in six languages; the only optional network call is a product search against Open Food Facts.

> **New here?** Read [AGENTS.md](AGENTS.md) first — it maps the architecture and has copy-paste recipes for the most common changes.

## 🚀 Quick Start

### Prerequisites
- Node.js 20+ (Angular 22 baseline)
- npm 10+ (the repo pins `packageManager: npm@11.19.1`)

### Installation

```bash
cd label-lens

# Install dependencies
npm install
```

### Development Server

Run the development server with live reload:

```bash
ng serve
```

Then open your browser to `http://localhost:4200/`. The app will automatically reload when you make changes. (Routing is hash-based, so deep links look like `http://localhost:4200/#/foods`.)

### Build for Production

```bash
ng build
```

This creates an optimized production build in the `dist/` directory with ahead-of-time compilation, minification, tree-shaking, and output hashing + size budgets (see `angular.json`).

> There is **no service worker** and the app is fully static — the only runtime network call is the optional Open Food Facts search, which degrades gracefully to manual entry.

### Running Tests

```bash
# Unit tests with Vitest (ng test → @angular/build:unit-test)
ng test
```

> No `*.spec.ts` tests exist yet, and there is **no e2e runner** configured.

## 📂 Project Structure

```
label-lens/
├── src/
│   ├── index.html          # App shell markup (<app-root>)
│   ├── main.ts             # bootstrapApplication(App, appConfig)
│   ├── styles.css          # Global styles + design tokens (CSS custom properties)
│   └── app/
│       ├── app.ts/.html/.css   # Root shell: nav, <router-outlet>, language switcher
│       ├── app.routes.ts       # 'scan', 'foods', 'myths', 'saved' (hash routing)
│       ├── app.config.ts       # Providers (zoneless by default — no zone.js)
│       ├── label/              # VIEW: the label scanner
│       ├── foods/              # VIEW: food database
│       ├── myths/              # VIEW: myth vs fact cards
│       ├── saved/              # VIEW: saved labels
│       ├── lib/                # Engine: i18n, scanner bus, nutrition-api, verdict, store
│       ├── data/               # thresholds, foods (numbers only), myths (ids only)
│       └── i18n/               # en/uk/es/fr/de/pl translation dictionaries
├── public/
│   └── favicon.ico
├── .angular/               # Angular cache (gitignored)
└── dist/                   # Production builds (gitignored)
```

> The four `label/`, `foods/`, `myths/`, `saved/` folders are **views** (standalone components), not a `components/` library. Human-facing text lives in `i18n/`; only the *data* (food numbers, myth ids) lives in `data/`. See [AGENTS.md](AGENTS.md) for how these connect.

## 🛠️ Common Commands

| Command | Description |
|---------|-------------|
| `ng serve` | Start development server (http://localhost:4200) |
| `npm start` | Same as `ng serve` |
| `npm run build` | Production build → `dist/` |
| `npm run watch` | Development build, watch mode |
| `ng generate component name` | Generate a new standalone component |
| `ng test` | Run Vitest unit tests (`@angular/build:unit-test`) |

## 📋 Configuration

- **Angular CLI**: `angular.json`
- **TypeScript**: `tsconfig.json` (base) / `tsconfig.app.json` (build) / `tsconfig.spec.json` (tests)
- **Code formatting**: `.prettierrc` (100 cols, single quotes, Angular HTML parser)
- **No environment files** — the app is fully static and reads no `.env` / `src/environments/`

## 🔧 Development Tips

1. **Follow the flat naming convention** — feature files are `label.ts/.html/.css`, `foods.ts/…`, `saved.ts/…` (not `*.component.ts`). Match the nearest neighbor when generating:
   ```bash
   ng generate component app/some-view
   ```

2. **Prefer signals for state.** The app is zoneless + `OnPush` by default, so keep reactive UI state as signals; there is no zone to schedule change detection for you (see AGENTS.md, “Change-detection gotchas”). RxJS is reserved for true streams — the search debounce in `label.ts` and the `ScannerBus` event.

3. **Keep i18n complete.** Human-facing text lives in the six dictionaries under `i18n/` and is type-checked against the `Translations` interface, so a missing key is a compile error. Add every new user-facing string to all six.

4. **Change the verdict by editing `data/thresholds.ts`.** The green/amber/red cut-offs (`THRESHOLDS`) are the single source of truth; remember kcal/sugar/salt/sat-fat are “lower is better” while fiber is inverted.

## 📚 Documentation

- [AGENTS.md](AGENTS.md) — Architecture guide + change recipes
- [CHANGELOG.md](CHANGELOG.md) — Release history
- [CONTRIBUTING.md](CONTRIBUTING.md) — General contribution guidelines
- [Angular Documentation](https://angular.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/)

## 🤝 Contributing

1. Create a feature branch from `main`
2. Make your changes, following the conventions in [AGENTS.md](AGENTS.md)
3. Run `ng build` and `ng test`, and check the app in a browser (zoneless mode has no CD safety net)
4. Commit and open a pull request

## 📜 License

No `LICENSE` file is included yet. The nutrition guidance is for **educational purposes** and is **not medical advice** — values are typical averages based on the EU nutrient-profiling model / WHO guidance; always check the actual label.
