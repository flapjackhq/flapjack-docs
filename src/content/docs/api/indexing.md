---
title: Indexing API
description: "Add, update and replace records on Flapjack Cloud, wait for tasks, and copy an index from Algolia."
---

Write requests follow the Algolia Search API. Use an API key that can write, and keep it on your backend. The examples use the client from [Getting Started](/getting-started/).

## Add or update records

`saveObjects` writes a list of records. Saving an `objectID` that already exists updates that record; it does not create a duplicate. If the index does not exist yet, the first write creates it.

```js
const responses = await client.saveObjects({
  indexName: 'products',
  objects: [
    { objectID: 'p1', name: 'Trail Running Shoes', brand: 'Northpeak', price: 129 },
    { objectID: 'p4', name: 'Insulated Bottle', brand: 'Alpenglow', price: 29 },
  ],
});

for (const { taskID } of responses) {
  await client.waitForTask({ indexName: 'products', taskID });
}
```

The same write over HTTP is a batch request:

```http
POST /1/indexes/{indexName}/batch
X-Algolia-Application-Id: YOUR_APPLICATION_ID
X-Algolia-API-Key: YOUR_API_KEY
Content-Type: application/json

{"requests":[{"action":"addObject","body":{"objectID":"example","name":"Example"}}]}
```

## Wait for a task

Writes are asynchronous. Each write returns a `taskID`, and the change is visible to searches once that task completes. Wait with `waitForTask`, or poll the task route:

```http
GET /1/indexes/{indexName}/task/{taskID}
```

## Replace all records

`replaceAllObjects` swaps the full contents of an index for a new list of records. Pass an empty list to empty the index.

```js
const result = await client.replaceAllObjects({ indexName: 'products', objects });

await client.waitForTask({
  indexName: 'products',
  taskID: result.moveOperationResponse.taskID,
});
```

The client builds the new contents in a temporary index and then moves it into place. The temporary index counts toward your index limit: on the free tier, with all 3 indexes in use, the call fails with `409` and `index_limit_reached`.

## Copy records from Algolia

This script reads every record from an Algolia index and writes it to the index of the same name on Flapjack Cloud:

```js
import { algoliasearch } from 'algoliasearch';

const algolia = algoliasearch(process.env.ALGOLIA_APPLICATION_ID, process.env.ALGOLIA_API_KEY);

const flapjack = algoliasearch(process.env.FLAPJACK_APPLICATION_ID, process.env.FLAPJACK_API_KEY, {
  hosts: [
    { url: 'search.flapjack.foo', protocol: 'https', accept: 'readWrite' },
    { url: 'search-2.flapjack.foo', protocol: 'https', accept: 'readWrite' },
    { url: 'search-3.flapjack.foo', protocol: 'https', accept: 'readWrite' },
  ],
});

const indexName = 'products';
const objects = [];

await algolia.browseObjects({
  indexName,
  aggregator: (response) => objects.push(...response.hits),
});

const responses = await flapjack.saveObjects({ indexName, objects });

for (const { taskID } of responses) {
  await flapjack.waitForTask({ indexName, taskID });
}
```

Records only: set your [settings](/api/settings/) and your [rules and synonyms](/api/rules-and-synonyms/) separately.

## Other record routes

Flapjack Cloud also supports the single-record routes (read, write, partial update and delete), `clear`, and `deleteByQuery`. They are listed in [Supported routes](/compatibility-and-limits/#supported-routes).

Batches apply to one index at a time. The cross-index `multipleBatch` is not supported yet.

## Limits

A write request body can be up to 10,485,760 bytes, and one serialized record up to 100,000 bytes. Plan limits on records and storage are in [Compatibility and limits](/compatibility-and-limits/#plan-limits).

*Last verified: 2026-12-02 against Flapjack Cloud (engine v1.0.23).*
