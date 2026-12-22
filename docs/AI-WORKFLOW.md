# How LabelLens was built — AI-first, human-owned

This document describes the actual workflow behind the project. It exists so
the "AI-first" claim is auditable from the repository itself, not just a
marketing line.

## The split

- **Human (the author):** product decisions and domain framing (traffic-light
  verdicts from EU nutrient-profiling bands, plain language, six languages,
  offline-first), architecture choices (zoneless + signals, standalone
  components, deterministic scoring with no LLM in the path), final review of
  every change, and acceptance in a real browser.
- **AI (pair programmer):** implementation of individual changes against the
  contracts below, test drafting, documentation, and migration work —
  always as a proposal that is reviewed, built, and tested before it lands.

No AI-generated code was merged without `npm run build` + `npm test` passing
and a manual pass through the affected views.

## The contracts the AI works from

1. **`AGENTS.md`** — the architecture map and change recipes ("how to add a
   food / a myth / a language / change a threshold"). Kept in sync with the
   code in the same commit that changes the architecture; a claim that no
   longer matches the code is a bug in the docs, not a detail.
2. **Design docs before code** — e.g. the Open Food Facts migration:
   `docs/search-a-licious-recon.md` (live API probing) →
   `docs/search-a-licious-migration-plan.md` → implementation. The
   personalization feature exists today only as
   `docs/personalization-scope.md` — deliberately, so its design (objective
   scoring stays untouched; personalization only adds context) is decided
   before any code is written.
3. **Tests as guardrails** — 42 Vitest specs (`verdict`, `i18n`,
   `nutrition-api`, `store`, `label`) pin the behaviour the AI is told not to
   break: threshold classification, brand-tag resolution, i18n completeness
   (a missing translation key is a compile error via the `Translations`
   interface), and the 1000 ms search debounce.
4. **TypeScript `strict`** — the compiler is the first reviewer; the AI
   cannot quietly paper over a bad assumption.

## What "AI-first" does not mean here

- Not "AI wrote it, I clicked accept." Every commit in the history is a
  reviewed, tested change with a message explaining the *why*.
- Not LLM features in the product. The verdict engine is fully deterministic;
  an LLM explanation layer, if it ever ships, must be grounded in the same
  engine's output (see the personalization scope, Phase B).
- Not AI inventing the domain. Thresholds, language coverage, and the
  offline-first constraint are product decisions made by the human, from EU
  nutrient-profiling / WHO guidance.

## Evidence in this repo

- `AGENTS.md` — the contract, versioned with the code.
- `docs/search-a-licious-recon.md` + `docs/search-a-licious-migration-plan.md`
  — recon → plan → implementation, in that order.
- `git log` — the change history, including refactors that removed AI-era
  scaffolding (e.g. the Subject-based `ScannerBus` replaced by a signal, the
  impure `TPipe` replaced by a typed `computed`).
