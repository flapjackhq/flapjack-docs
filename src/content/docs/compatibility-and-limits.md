---
title: Compatibility and limits
description: "Checked hosted capabilities, refused operations, request limits and region."
lastUpdated: 2026-12-02
---

**Checked: 2026-12-02.** Hosted production: API `944db40`, engine `v1.0.23`.

**Scope: Flapjack Cloud.** Self-hosted engine APIs have a different exposure boundary; the engine's complete OpenAPI is not a specification for the hosted search host.

## Connection and checked behavior

Use the official Algolia clients with your account's application ID and API key and HTTPS host `search.flapjack.foo`. The [Algolia guide](/migrate-from-algolia/) contains the JavaScript 5.64.0 sample executed against production on the date above.

Read-only checks through that front door verified an empty-query search on an existing 50-record demo index, settings reads, facet counts, synonym search and rule search. Write support below is checked against the cell classifier and source; this documentation task did not mutate a production index.

## Accepted-route inventory

The source-checked classifier admits the following method and path families. `{indexName}` is an account-owned logical name, not a physical engine identifier. A matched route still undergoes credential, ACL, index-ownership, body and engine validation; admission is not a promise that every parameter or setting is implemented.

| Method | Path | Use |
| --- | --- | --- |
| GET | `/1/indexes` | List account indexes |
| POST | `/1/indexes/*/queries` | Multi-index search |
| POST | `/1/indexes/{indexName}/query` | Search |
| POST | `/1/indexes/{indexName}/browse` | Browse |
| POST | `/1/indexes/{indexName}/objects` | Single-index object retrieval |
| GET, PUT, DELETE | `/1/indexes/{indexName}/{objectID}` | Individual object operations |
| POST, PUT | `/1/indexes/{indexName}/{objectID}/partial` | Partial object update |
| POST | `/1/indexes/{indexName}` | Object write with generated ID |
| DELETE | `/1/indexes/{indexName}` | Delete index |
| POST | `/1/indexes/{indexName}/batch` | Single-index batch |
| GET, PUT, POST | `/1/indexes/{indexName}/settings` | Index settings |
| GET | `/1/indexes/{indexName}/task/{taskID}` | Task state |
| POST | `/1/indexes/{indexName}/clear` | Clear records |
| POST | `/1/indexes/{indexName}/deleteByQuery` | Filtered deletion |
| POST | `/1/indexes/{indexName}/operation` | Index operation; payload restrictions still apply |
| POST | `/1/indexes/{indexName}/facets/{facetName}/query` | Facet values |
| POST | `/1/indexes/{indexName}/facets/{facetName}/searchForFacetValues` | Facet-value alias |
| GET, PUT, DELETE | `/1/indexes/{indexName}/synonyms/{objectID}` | Synonym item |
| POST | `/1/indexes/{indexName}/synonyms/search` | Search synonyms |
| POST | `/1/indexes/{indexName}/synonyms/batch` | Synonym batch |
| POST | `/1/indexes/{indexName}/synonyms/clear` | Clear synonyms |
| GET, PUT, DELETE | `/1/indexes/{indexName}/rules/{objectID}` | Rule item |
| POST | `/1/indexes/{indexName}/rules/search` | Search rules |
| POST | `/1/indexes/{indexName}/rules/batch` | Rule batch |
| POST | `/1/indexes/{indexName}/rules/clear` | Clear rules |

The cell admits OPTIONS preflight only for paths with an accepted operation. Encoded path separators and malformed credentials are refused. Arbitrary direct-engine routes are not made available by using the engine's OpenAPI document.

## Refused today

The hosted migrant lane's committed `expected-fail.json` declares these four unaccepted cases:

| Lane case | Hosted boundary |
| --- | --- |
| `11.addApiKey` | `/1/keys` is not accepted; manage account keys in the console |
| `11.securedSearch` | Secured search keys are not an accepted substitute for Cloud credentials |
| `11.getObjects` | Cross-index object retrieval is not accepted; single-index `/objects` is a separate route |
| `11.multipleBatch` | Cross-index batch writes are not accepted; use an account-owned single-index batch |

The classifier also excludes analytics, insights events, A/B testing, personalization, recommendations, dictionaries and direct engine administration route families. A capability present on the engine's direct API does not establish hosted availability.

Settings containing `replicas` currently return **400**, **`not supported yet: replicas`**, with no task. Sorted replicas are not available. Hosted HA and nearest-region routing are not available in this checked version. No future delivery date is promised here.

## Plan and request limits

The live public pricing page advertises:

| Free-tier allowance | Limit |
| --- | --- |
| Indexes per account | 3 indices |
| Records | 100,000 |
| Hot storage | 250 MB |
| Searches | 50,000 per month |

The public page labels storage in MB; the control-plane free storage calculation uses 1,048,576 bytes per configured MB. The published hot-storage rate is $0.05/MB-month, and the paid-plan minimum is $15/month. Paid activation is unavailable: **Paid plans coming soon**. No additional paid-plan allowance is promised by this page.

| Request boundary | Limit |
| --- | --- |
| Cell search/read body | 1,048,576 bytes (1 MiB) |
| Cell mutation body | 10,485,760 bytes (10 MiB) |
| Multi-index search | 50 requests in one body |
| Engine serialized record, default | 100,000 bytes |

A valid batch body can contain an invalid or oversized record. Await task completion for an accepted write, and inspect the error response for a refused write. Neither route admission nor an HTTP request-size allowance increases the account's quota.

## Region

The live customer catalog contains only **us-east-1 — US East (N. Virginia)**, which is also the default region. Its managed-recovery flag is false. This is the hosted catalog, not a list of locations where someone could self-host an engine.

## Verification sources

Checked against the served API and console identity and pricing page on 2026-12-02, the live authenticated region catalog, and read-only requests using the official JavaScript client. Source checks used `fjcloud_dev` origin/main `a322c229` (`internal/algoliadataplane/request.go`, `body.go`, `web/tests/fixtures/algolia_migrant/expected-fail.json`, `web/src/lib/pricing.ts`) and the released v1.0.23 source's 100,000-byte default record limit. The relevant cell classifier/body files are unchanged from deployed `944db40`.

A hosted OpenAPI projection is not published in this update. The full engine specification includes 146 operations, wildcard-path differences and engine-only schemas; a route-only filter would overstate hosted support. This accepted-route inventory is the explicit boundary until a classifier-checked hosted projection is available.
