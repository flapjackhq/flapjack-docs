---
title: Index Management API
description: "Create, list, copy and delete indexes on Flapjack Cloud, and where API keys are managed."
---

Index routes follow the Algolia Search API. The examples use the client from [Getting Started](/getting-started/).

## Create an index

There is no create call. An index is created the first time you write to it, for example with [`saveObjects`](/api/indexing/#add-or-update-records).

The free tier allows 3 indexes per account. See [Plan limits](/compatibility-and-limits/#plan-limits).

## List indexes

```js
const result = await client.listIndices({ page: 0, hitsPerPage: 100 });

console.log(result.items.map((item) => item.name));
```

`GET /1/indexes` returns the indexes in your account under the names you gave them.

## Delete an index

Use `DELETE /1/indexes/{indexName}`, or delete the index in the console: open **Indexes**, select the index, choose **Delete this index**, type the index name and confirm with **Permanently Delete**.

## Clear, copy and move

`POST /1/indexes/{indexName}/clear` clears the records of an index.

`POST /1/indexes/{indexName}/operation` copies or moves an index. It is tested through [`replaceAllObjects`](/api/indexing/#replace-all-records), which copies the settings, rules and synonyms of an index to a temporary index, fills it, and moves it over the original.

## API keys

Create and manage API keys in the console under **API Keys**. Key management through the API (`/1/keys`) is not supported yet; see [Not supported yet](/compatibility-and-limits/#not-supported-yet).

*Last verified: 2026-12-02 against Flapjack Cloud (engine v1.0.23).*
