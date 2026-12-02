---
title: Search API
description: "Search routes accepted by the hosted cell."
lastUpdated: 2026-12-02
---

**Checked: 2026-12-02.** Hosted production: API `944db40`, engine `v1.0.23`.

**Scope: Flapjack Cloud.**

## Query an existing index

```http
POST /1/indexes/{indexName}/query
X-Algolia-Application-Id: YOUR_APPLICATION_ID
X-Algolia-API-Key: YOUR_API_KEY
Content-Type: application/json

{"query":"","hitsPerPage":5}
```

The [executed JavaScript example](/migrate-from-algolia/) returns the `hits` array and total `nbHits` through the front door. A read-only production check also verified facet counts for the populated demo index's `brand`, `category` and `color` facets.

The cell accepts multi-index search at `POST /1/indexes/*/queries` and facet-value search at the routes listed in [Compatibility and limits](/compatibility-and-limits/). The search-body limit is 1,048,576 bytes. These route facts do not promise identical relevance to another service for every dataset.
