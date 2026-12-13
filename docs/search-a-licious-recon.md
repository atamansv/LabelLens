# search-a-licious API — live recon notes (Phase 0)

Verified with direct HTTP probes on **2026-12-13** against `https://search.openfoodfacts.org`.
These are the observed facts the migration code must be written against — do not trust the Swagger
schema names alone; the live envelope differs from what the docs imply.

## Endpoint & health

- `GET /health` → `200 {"status": "success", "timestamp": …, "results": [...]}` (checks Redis + ES
  connectivity). Usable as a dev-mode liveness probe.

## Response envelope (`/search`)

Top-level keys, in order of importance for us:

```jsonc
{
  "hits": [ /* …full product documents… */ ],  // ← results live under "hits" (NOT "products"/"items")
  "count": 4564,            // total result count (not page size)
  "page": 1,
  "page_size": 5,
  "page_count": 913,
  "facets": {},              // populated only when facets= requested
  "charts": {},
  "aggregations": null,
  "took": 6,                 // ms
  "timed_out": false,
  "is_count_exact": true,
  "warnings": null,
  "debug": null               // populated only when debug_info= requested
}
```

## Document (hit) shape

A hit is the **full OFF product document** — field selection params (`fields=…`) do not exist; the
index serves everything. Fields relevant to `mapProduct`:

| Field | Legacy CGI type | search-a-licious type | Migration impact |
|---|---|---|---|
| `code` | string | string | none |
| `product_name` | string | string | none |
| `brands` | **string** (`"Coca-Cola"`) | **list** (or absent/`null`) | ⚠️ must normalize: `(brands ?? []).join(', ')` |
| `quantity` | string | string or `null` (observed `null` on indexed products) | keep existing null-safe handling |
| `nutriments` | flat dict, `_100g`/`_100ml` keys | same flat dict (`energy-kcal_100g`, `sugars_100g`, …) | mapping logic unchanged |

Also present: `categories` (list of `en:`-prefixed tags), `nutrition_grades`, `nutriscore_data`,
`images`, `ingredients` — all unused today; ignore.

## Query syntax

- `GET /search?q=cola&page=1&page_size=5` → plain full-text; unrecognized words are searched as
  full text (per docs), `count: 4564`.
- `GET /search?q=product_name:"nutella"` → field-scoped Lucene; `count: 357`.
  Works, but requires quoting/escaping user input — keep plain full-text as the default.
- `POST /search` with JSON body `{"q": …, "page": …, "page_size": …}` → identical behavior
  (`PostSearchParameters`). Use only if privacy-sensitive params are ever added.
- Pagination: `page` + `page_size` (same names as legacy, no `action`/`json`/`search_terms` params).

## Autocomplete

`GET /autocomplete?q=nut&taxonomy_names=brands&size=5` →

```json
{"took": 4, "timed_out": false, "options": [
  {"id": "xx:nutella", "text": "Nutella", "name": "Nutella", "score": 90.0,
   "input": "nut", "taxonomy_name": "brands"}
], "debug": null}
```

- `q` and `taxonomy_names` are required; `langs` (default `en`), `size` (default 10),
  `fuzziness` optional.
- Non-Latin input (tested with a Ukrainian query) returns `options: []` rather than an error —
  taxonomy coverage is English-centric.

## CORS & rate limits

- **CORS: fully open.** With any `Origin` header, responses carry
  `access-control-allow-origin: <origin>` and `access-control-allow-credentials: true`;
  preflight (`OPTIONS`) returns `access-control-allow-methods: GET, POST, PUT, DELETE, OPTIONS`,
  `access-control-allow-headers: content-type`, `access-control-max-age: 600`.
  → Direct browser calls from the LabelLens SPA are fine.
- **No rate-limit headers** (`rate-limit`/`retry-after` absent on observed responses). Keep the
  existing single retry on 503 as cheap insurance.

## Brand tags vs. display names

- `/search` hits carry `brands` as **raw tag keys** (`<lang>:<slug>`, e.g. `xx:nutella`,
  `en:unspecified`-style; `xx` = non-language-specific), **not** display names — the legacy CGI
  resolved tags server-side, this API does not.
- Passing `facets=brands` makes each facet item carry the **display form**: `{key: "xx:nutella",
  name: "Nutella", count, selected}`. Tags outside the facet list (rare/oddly-cased keys such as
  `xx:Ferrero`, `xx:Steak 'N Shake`, even non-Latin `xx:可口可乐`) fall back to the raw key.
- `/autocomplete` also resolves slug → display name (`q=coca-cola` → `name: "Coca-Cola"`), but it
  is a fuzzy suggestion endpoint and would cost one call per brand — the facet route is free and
  rides along with the search response.
- **Adopted approach** (implemented in `lib/nutrition-api.ts`): request `facets=brands` with the
  search, build a tag→name map from the facet items, and **always strip the `<lang>:` prefix from
  the final value** — a no-op for resolved names, and the cleanup for tags the taxonomy echoed back
  unresolved (`xx:Steak 'N Shake` → `Steak 'N Shake`).

## Legacy API status (for urgency assessment)

`GET https://world.openfoodfacts.org/cgi/search.pl?search_terms=cola&…&json=1` still returns
`200 {"count", "page", "page_count", "page_size", "products", "skip"}` with `brands` as a
**string**. The migration is a contract-stability improvement, not an emergency.

## Minimal request samples (for spec fixtures)

```
GET https://search.openfoodfacts.org/search?q=cola&page=1&page_size=5
→ 200 {"hits": [{…}], "count": 4564, "page": 1, "page_size": 5, "page_count": 913, …}

GET https://search.openfoodfacts.org/autocomplete?q=nut&taxonomy_names=brands&size=5
→ 200 {"options": [{…}], …}

GET https://search.openfoodfacts.org/health
→ 200 {"status": "success", …}
```