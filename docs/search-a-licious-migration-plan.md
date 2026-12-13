# Migration plan — Open Food Facts search → search-a-licious API

Status: **implemented — cutover done** (2026-12-13). Decision: **direct cutover, no legacy
fallback** — the dual-endpoint switch from the original Phase 1/3 design was skipped; the old CGI
code path is deleted. Recon verified live on 2026-12-13 — see
`docs/search-a-licious-recon.md` · Target docs: <https://search.openfoodfacts.org/docs>
(OpenAPI 3.1: `https://search.openfoodfacts.org/openapi.json`)

## 1. Why

LabelLens currently queries the **legacy OFF search CGI**:

```
GET https://world.openfoodfacts.org/cgi/search.pl
    ?search_terms=…&search_simple=1&action=process&json=1
    &page_size=5&fields=code,product_name,brands,quantity,nutriments
```

This endpoint is the old, form-based search layer. Open Food Facts is building its next-generation
search on **search-a-licious** (an Elasticsearch-backed service maintained by the OFF team),
which exposes a clean, versioned JSON API and is what the official OFF web UI (and its
web-components) is moving to. Migrating gives us:

- a stable, documented, versioned contract instead of a CGI form contract;
- typed OpenAPI schemas (we can generate/derive TS types);
- **Lucene query syntax** + sort scripts + facet support for future features;
- separate **taxonomy autocomplete** endpoint (brands/categories/labels) without extra round-trips.

No API key is required; the service is free and open (AGPL on the server, MIT-style on usage).

## 2. Current integration audit (what touches the API today)

| Touch-point | File | What it does |
|---|---|---|
| HTTP client | `src/app/lib/nutrition-api.ts` | `NutritionApi.search(query)` → GET `/cgi/search.pl`, `HttpParams` with `search_terms`, `search_simple`, `action`, `json`, `page_size=5`, `fields=code,product_name,brands,quantity,nutriments`; `retry({count: 1, delay: 800})`; maps OFF response → `ProductHit[]` |
| Response types | `src/app/lib/nutrition-api.ts` | `OffNutriments`, `OffProduct`, `OffSearchResponse`, exported `ProductHit` |
| Mapping logic | `src/app/lib/nutrition-api.ts` | `pickRaw` / `pickWithFallback` / `mapProduct` (liquid vs solid, kJ→kcal, rounding) |
| Consumer | `src/app/label/label.ts` | Debounced (RxJS) autocomplete: merges local `FOODS` + remote hits, dedupes by lowercase name, caps at 8 |
| Consumer | `src/app/foods/foods.ts` | Food database view (reads local data, no direct API use — verify) |
| Tests | `src/app/lib/nutrition-api.spec.ts` | HttpTestingController mocks matching `req.url.includes('/cgi/search.pl')` |
| Tests | `src/app/label/label.spec.ts` | Mocks the same URL substring; asserts suggestion pipeline behavior |
| Docs | `AGENTS.md`, `docs/personalization-scope.md` (if referenced) | Describe the search pipeline in prose |

**The key architectural fact:** all HTTP + mapping is isolated in `lib/nutrition-api.ts` behind the
`NutritionApi` interface and the `ProductHit` shape. Consumers only see `search(query) →
Observable<ProductHit[]>`. If we keep that interface stable, **no view code changes are required** —
the migration is a swap of the client internals.

## 3. What the new API looks like (from the OpenAPI spec)

Base URL: `https://search.openfoodfacts.org`

| Endpoint | Method(s) | Purpose |
|---|---|---|
| `/search` | GET, POST | Main search. Query params (GET) / JSON body (POST): `q` (Lucene syntax), `page`, `page_size`, `sort_by`, `facets`, `filters`, `langs`, `debug_info` |
| `/autocomplete` | GET | Taxonomy autocomplete: `q` (required), `taxonomy_names` (required, comma-separated), `langs`, `size` (default 10), `fuzziness` |
| `/document/{identifier}` | GET | Fetch a single full document by ID (`index_id` optional) — useful for re-fetching full product docs |
| `/chart` | GET, POST | Vega chart definitions over the whole result set |
| `/health` | GET | Healthcheck (handy for a status probe) |

Notable differences vs. the legacy CGI:

- **Query language:** `q=` with Lucene syntax (e.g. `product_name:"cola"`,
  `categories_tags:"en:beverages"`) instead of free `search_terms`.
- **Response envelope (verified live):** results live under **`hits`** — the envelope is
  `{hits[], count, page, page_size, page_count, facets, charts, took, …}`, not the old
  `{count, products[]}`. ⚠️ Schema gotchas found in recon:
  - `brands` is a **list** in the new API (legacy returns a plain string) — the mapping layer must
    normalize (e.g. `(brands ?? []).join(', ')`);
  - `quantity` can be `null` even when nutriments exist — keep null-safe handling.
  - Hits are **full documents** — there is no `fields=` selection param; ignore the extra keys.
  Details and samples: `docs/search-a-licious-recon.md`.
- **POST for privacy:** POST `/search` takes `PostSearchParameters` (same fields as JSON body) —
  relevant only if we later add personalized ranking; not needed now.
- **`index_id`:** lets you pin a specific index; omit it to use the default index.
- No auth, no API key; CORS must be confirmed (the official UI is a separate frontend, so the API is
  expected to be CORS-open — verify in Phase 0).

## 4. Target design

Keep the public surface of `NutritionApi` unchanged:

```ts
// lib/nutrition-api.ts (target)
search(query: string): Observable<ProductHit[]>      // same signature
getAutocomplete?(query: string): Observable<…>       // optional, see 5.4
```

Internals change:

- **Endpoint:** `https://search.openfoodfacts.org/search` (GET; params → `HttpParams`).
- **Query translation:** wrap the user's raw text so it can't break Lucene parsing — either
  send as plain full-text (`q=<text>`, unrecognized words are searched as full text per the docs)
  or field-scoped: `q=product_name:"<text>"` with quotes/colons escaped. Prefer plain full-text
  first (simplest, matches current behavior); consider field-scoped as a later ranking improvement.
- **Parsing:** rename internal types (`OffSearchResponse` → e.g. `SearchResponse` with `items`
  instead of `products`); `mapProduct` and the nutrient-picking logic stay as-is (field names inside
  products are unchanged, pending Phase 0 verification).
- **Keep** the existing resilience behavior: one retry with 800 ms delay; failures propagate as
  errors so the scanner shows "unreachable" vs "empty" correctly.
- **Pinning the contract (optional, recommended later):** copy the relevant subset of
  `openapi.json` into `docs/` or generate types with `openapi-typescript` so a future API change
  becomes a compile error instead of a runtime surprise.

## 5. Phased plan

### Phase 0 — Recon (½ day, no code changes) — ✅ DONE 2026-12-13

All probes ran against the live API; findings recorded in
[`search-a-licious-recon.md`](search-a-licious-recon.md):

1. ✅ Response envelope verified: results under `hits[]`; `code`, `product_name`, `nutriments`
   (flat `_100g` keys) present; `brands` is a **list** (must be normalized to a string);
   `quantity` can be `null`.
2. ✅ **CORS is fully open** (origin reflection, preflight OK) — direct browser calls work.
3. ✅ No rate-limit/`retry-after` headers observed; keep the single 503 retry as insurance.
4. ✅ `/health` returns `{"status": "success", …}` — usable as a dev liveness probe.
5. ➕ Bonus: the legacy `/cgi/search.pl` still serves 200 — migration is a contract-stability
   improvement, not an emergency.

### Phase 1 — Client refactor (implemented as a direct cutover, no switch) — ✅ DONE 2026-12-13

The dual-endpoint switch below was **skipped by decision**: the legacy path had no other consumer,
so the client was rewritten straight onto `search.openfoodfacts.org/search`.

1. Refactor `nutrition-api.ts`:
   - extract URL/params into a small config (`SEARCH_BASE_URL`),
   - implement `search-a-licious` request builder (`q`, `page_size=5`, `fields`-equivalent via
     whatever field-selection the new API supports — if the API returns full documents, drop the
     param and rely on `_source` filtering server-side),
   - map the new response envelope → `ProductHit[]`.
2. Add an env/constant switch (`useNewSearch: boolean`, default off) so the old CGI path remains
   reachable during rollout.
3. Run `npm run build` and `npm test` — the existing two specs in
   `nutrition-api.spec.ts` must still pass (they assert URL contains `/cgi/search.pl`; keep them
   green under the old path, or parameterize the URL matcher).

### Phase 2 — Update tests — ✅ DONE 2026-12-13 (40/40 green)

1. In `nutrition-api.spec.ts`: add fixtures for the **new** envelope (`{hits: [...]}` instead of
   `{products: [...]}`) and assert the request hits `search.openfoodfacts.org/search` with the
   expected params; keep the retry-on-503 test.
2. In `label.spec.ts`: update the mocked URL matcher (currently `/cgi/search.pl`) to the new URL, or
   mock at the `NutritionApi` level (cleaner: `providers: [{provide: NutritionApi, useValue: stub}]`).
3. Add a mapping unit test for the liquid/solid + kJ→kcal fallbacks (currently only covered
   indirectly).

### Phase 3 — Cut over and delete the legacy path — ✅ DONE 2026-12-13

1. ~~Flip the switch~~ — no switch was introduced; the legacy URL is gone from the codebase
   (`SEARCH_URL` points only at `search.openfoodfacts.org/search`).
2. Legacy `OffSearchResponse` type deleted; `SearchResponse` (`hits[]`) is the internal type and
   `ProductHit` remains the only public type — unchanged for consumers.
3. Prose docs updated: `AGENTS.md` (client description, data-flow diagram, index), `CHANGELOG.md`
   (Unreleased → Changed/Fixed), this plan.
4. `npm test` (40/40) and `npm run build` green. ➕ Fixed a **pre-existing** spec bug found during
   the cutover: `label.spec.ts` advanced fake time by 300 ms while the component debounces by
   1000 ms (broken since b68ac93) — it now advances past the real debounce. Manual browser smoke
   pass: pending (needs a browser session).

### Phase 4 (optional follow-ups — do not bundle with the migration)

- **Taxonomy autocomplete:** `/autocomplete?taxonomy_names=brands,categories&size=5` could power
  brand/category chips in the Foods view.
- **Facet filtering** in the Foods view (`facets=…&filters=…`) if we ever index more than the
  curated local list.
- **`/chart`** for a "nutrient distribution" visual (likely out of scope; note in backlog only).

## 6. Risks & mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| ~~New API response shape differs from assumed~~ | ~~Mapping silently returns empty~~ | **Resolved in Phase 0**: envelope is `{hits[]}`; recon doc pins the verified shape. Mapping unit tests (Phase 2) still guard it |
| ~~CORS policy blocks direct browser calls~~ | ~~Feature dead on arrival~~ | **Resolved in Phase 0**: CORS fully open (origin reflection, preflight 200) |
| Rate limits / 503s from the new service (Elasticsearch backend, same infra family) | Degraded suggestions | Keep the existing single retry; failures already degrade gracefully to local foods + manual entry (no hard dependency) |
| API instability (pre-1.0: version is `0.1.0`) | Contract churn | Pin via generated types (Phase 4) and the checked-in response samples; the `ProductHit` boundary isolates consumers from schema changes |
| Query syntax breakage from user input (Lucene metacharacters: `:`, `"`, `+`, `-`) | 422/400 errors on odd input | Send plain full-text (no field scoping) initially; if field-scoping later, escape or sanitize the query |

## 7. Rollout & rollback

- The app is a **static SPA with no backend** — "rollout" is simply a build. The env/constant switch
  in Phase 1 gives an instant rollback path (flip back, rebuild); after Phase 3 the legacy code is
  deleted, and rollback = revert the merge commit.
- No user data, no persistence, no API keys involved — nothing to migrate on the user side.
- Update `CHANGELOG.md` with the new endpoint and any behavior changes (e.g. different ranking =
  slightly different suggestion order).

## 8. Definition of done

- [x] `NutritionApi.search()` calls only `search.openfoodfacts.org/search` (no switch — deleted).
- [x] All specs green (40/40); mocked URL matchers updated; new-envelope (`hits[]`) fixtures added;
      mapping tests added (liquid/solid, kJ→kcal, brands-list normalization).
- [ ] Scanner autocomplete verified manually in a browser (query text is passed through untranslated
      — no i18n keys need changes, the *placeholder* strings stay).
- [x] `AGENTS.md` and docs no longer mention `/cgi/search.pl`.
- [x] `CHANGELOG.md` entry added (Unreleased → Changed).