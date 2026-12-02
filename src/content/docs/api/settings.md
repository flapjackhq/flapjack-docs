---
title: Settings API
description: "Read and change index settings on Flapjack Cloud: searchable attributes, facets and custom ranking."
---

Settings requests follow the Algolia Search API. The examples use the client from [Getting Started](/getting-started/).

## Read settings

```js
const settings = await client.getSettings({ indexName: 'products' });
```

Over HTTP: `GET /1/indexes/{indexName}/settings`.

## Change settings

```js
const { taskID } = await client.setSettings({
  indexName: 'products',
  indexSettings: {
    searchableAttributes: ['name', 'brand', 'category', 'description'],
    attributesForFaceting: ['searchable(brand)', 'searchable(category)'],
    customRanking: ['desc(popularity)'],
  },
});

await client.waitForTask({ indexName: 'products', taskID });
```

A settings change is a task, like any other write. Wait for it before you search. Over HTTP: `PUT /1/indexes/{indexName}/settings`; the `POST` form is accepted too.

## Supported settings

| Setting | Effect |
| --- | --- |
| `searchableAttributes` | Queries match only the listed attributes. |
| `attributesForFaceting` | Makes attributes available for `facets` and `filters`. Wrap an attribute in `searchable(...)` to search its values with `searchForFacetValues`. |
| `customRanking` | Orders equally relevant matches by a numeric attribute, with `asc(...)` or `desc(...)`. Remaining ties fall through to the next ranking criterion. |

`replicas` is not supported yet. See [Not supported yet](/compatibility-and-limits/#not-supported-yet).

Rules and synonyms have their own routes: see [Rules and Synonyms](/api/rules-and-synonyms/).

*Last verified: 2026-12-02 against Flapjack Cloud (engine v1.0.23).*
