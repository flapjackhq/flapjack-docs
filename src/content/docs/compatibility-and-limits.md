---
title: Compatibility and limits
description: "What Flapjack Cloud supports from the Algolia Search API, what is not supported yet, and the plan, request and region limits."
---

This page covers Flapjack Cloud. It lists the Algolia Search API routes the service supports, the client methods tested against it, the features that are not supported yet, and the limits that apply to your account and requests.

## Connection

Use the official Algolia clients with your application ID, your API key and the host `search.flapjack.foo` over HTTPS. [Migrate from Algolia](/migrate-from-algolia/) has a working JavaScript sample.

## Tested client methods

These methods of the official JavaScript client (`algoliasearch`) are tested end to end against Flapjack Cloud:

| Task | Client method |
| --- | --- |
| Add or update records | `saveObjects` |
| Replace all records in an index | `replaceAllObjects` |
| Wait for a write to finish | `waitForTask` |
| Search an index | `searchSingleIndex` |
| Search facet values | `searchForFacetValues` |
| Read every record | `browseObjects` |
| Change index settings | `setSettings` |
| Save synonyms | `saveSynonyms` |
| Save rules | `saveRules` |
| List indexes | `listIndices` |

Version 4 of the JavaScript client is tested for search and for `saveObjects`. InstantSearch.js is tested in a browser with the lite client; see [InstantSearch.js](/guides/instantsearch/).

Search results for typo tolerance, prefix matching, filters, facet counts, highlighting, searchable attributes and custom ranking are tested against results recorded from Algolia. [Search](/api/search/#matching-behavior) describes the tested behavior.

## Supported routes

Requests and responses on these routes follow the [Algolia Search API](https://www.algolia.com/doc/rest-api/search). `{indexName}` is the index name you chose.

| Use | Method | Path |
| --- | --- | --- |
| List your indexes | GET | `/1/indexes` |
| Search several indexes in one request | POST | `/1/indexes/*/queries` |
| Search | POST | `/1/indexes/{indexName}/query` |
| Browse | POST | `/1/indexes/{indexName}/browse` |
| Retrieve records from one index | POST | `/1/indexes/{indexName}/objects` |
| Read, write or delete one record | GET, PUT, DELETE | `/1/indexes/{indexName}/{objectID}` |
| Partially update a record | POST, PUT | `/1/indexes/{indexName}/{objectID}/partial` |
| Add a record with a generated ID | POST | `/1/indexes/{indexName}` |
| Delete an index | DELETE | `/1/indexes/{indexName}` |
| Batch write to one index | POST | `/1/indexes/{indexName}/batch` |
| Read or change settings | GET, PUT, POST | `/1/indexes/{indexName}/settings` |
| Check a task | GET | `/1/indexes/{indexName}/task/{taskID}` |
| Clear records | POST | `/1/indexes/{indexName}/clear` |
| Delete records that match a filter | POST | `/1/indexes/{indexName}/deleteByQuery` |
| Copy or move an index; tested through `replaceAllObjects` | POST | `/1/indexes/{indexName}/operation` |
| Search facet values | POST | `/1/indexes/{indexName}/facets/{facetName}/query` |
| Search facet values (alias) | POST | `/1/indexes/{indexName}/facets/{facetName}/searchForFacetValues` |
| Read, write or delete one synonym | GET, PUT, DELETE | `/1/indexes/{indexName}/synonyms/{objectID}` |
| Search synonyms | POST | `/1/indexes/{indexName}/synonyms/search` |
| Save synonyms | POST | `/1/indexes/{indexName}/synonyms/batch` |
| Clear synonyms | POST | `/1/indexes/{indexName}/synonyms/clear` |
| Read, write or delete one rule | GET, PUT, DELETE | `/1/indexes/{indexName}/rules/{objectID}` |
| Search rules | POST | `/1/indexes/{indexName}/rules/search` |
| Save rules | POST | `/1/indexes/{indexName}/rules/batch` |
| Clear rules | POST | `/1/indexes/{indexName}/rules/clear` |

If `multipleBatch` fails partway through, earlier accepted writes remain, later runs are not attempted, and a client retry sends the earlier runs again.

The `delete` action in `multipleBatch` deletes a record here; in Algolia it deletes the index.

CORS preflight (`OPTIONS`) requests are answered on every supported route, so browsers can call the search host directly.

## Not supported yet

| Feature | Behavior today |
| --- | --- |
| API key management through the API (`/1/keys`, for example `addApiKey`) | Rejected. Create and manage keys in the console. |
| Secured API keys (`generateSecuredApiKey`) | A request signed with a secured key returns `403` with `Invalid Application-Id or API-Key`. |
| Cross-index `getObjects` | Rejected. Read records from one index at a time. |
| Cross-index `multipleBatch` | Rejected. Send one batch per index. |
| Replicas, including sorted replicas | A settings update that contains `replicas` returns `400` with `not supported yet: replicas` and creates no task. |
| Analytics and Insights events | Not available. |
| A/B testing, personalization and recommendations | Not available. |
| Dictionaries | Not available. |

Key management, cross-index `getObjects`, `multipleBatch` and replicas fail with an error message that contains `not supported yet:`.

Sorted replicas are not available, so sorting by a replica index (for example with the InstantSearch `sortBy` widget) is not available either. The service does not offer nearest-region routing.

## High availability

New indexes on paid plans automatically get an HA pair, with a writer in one region and a follower in the other.

*Paid HA checked 2026-12-03 against engine v1.0.26.*

## Plan limits

The free tier includes:

| Free tier | Limit |
| --- | --- |
| Indexes per account | 3 |
| Records | 100,000 |
| Hot storage | 250 MB |
| Searches | 50,000 per month |

Storage is measured in MB of 1,048,576 bytes. The published rate for hot storage is $0.05/MB-month, and paid plans have a $15/month minimum. Paid plans are coming soon and cannot be activated yet.

`replaceAllObjects` builds the new contents in a temporary index, and that index counts toward your index limit. With all 3 free-tier indexes in use, it fails with `409` and `index_limit_reached`. Keep one index slot free if you rely on it.

## Request limits

| Request | Limit |
| --- | --- |
| Search or read request body | 1,048,576 bytes (1 MiB) |
| Write request body | 10,485,760 bytes (10 MiB) |
| Queries in one multi-index search | 50 |
| One record, serialized | 100,000 bytes |

The record limit applies to each record separately: a batch that fits the request limit can still contain a record that is too large.

## Regions

HA pairs use **us-east-1**, US East (N. Virginia), and **eu-west-1**, Europe (Ireland).

## Self-hosted engine

The self-hosted engine exposes more routes than Flapjack Cloud. Its OpenAPI document describes the engine, not the hosted service; for Flapjack Cloud, use the list of supported routes above.

*Last verified: 2026-12-02 against Flapjack Cloud (engine v1.0.23).*
