---
title: Rules and Synonyms API
description: "Save synonyms and rules on Flapjack Cloud with the official Algolia client."
---

Rules and synonyms follow the Algolia Search API. The examples use the client from [Getting Started](/getting-started/). Saving either one is a task: wait for it before you search.

## Synonyms

This example makes `trail` and `trackway` equivalent, so a search for `trackway` finds records that contain "trail":

```js
const { taskID } = await client.saveSynonyms({
  indexName: 'products',
  synonymHit: [{ objectID: 'trail-trackway', type: 'synonym', synonyms: ['trail', 'trackway'] }],
  replaceExistingSynonyms: true,
});

await client.waitForTask({ indexName: 'products', taskID });
```

## Rules

This example rewrites the query: when the query is exactly `hydration`, the search runs for `bottle` instead.

```js
const { taskID } = await client.saveRules({
  indexName: 'products',
  rules: [
    {
      objectID: 'hydration-to-bottle',
      conditions: [{ pattern: 'hydration', anchoring: 'is' }],
      consequence: { params: { query: 'bottle' } },
    },
  ],
  clearExistingRules: true,
});

await client.waitForTask({ indexName: 'products', taskID });
```

## Routes

Flapjack Cloud supports reading, writing and deleting a single synonym or rule, and the search, batch and clear routes for both. They are listed in [Supported routes](/compatibility-and-limits/#supported-routes).

*Last verified: 2026-12-02 against Flapjack Cloud (engine v1.0.23).*
