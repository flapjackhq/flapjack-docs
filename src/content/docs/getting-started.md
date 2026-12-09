---
title: Getting Started
description: "Connect to Flapjack Cloud with the official Algolia client, index records and run a search."
---

Flapjack Cloud implements the Algolia Search API, so you use the official Algolia client. This page takes you from a new account to a first search. To run the engine on your own machine instead, go to [Self-Hosting](/guides/self-hosting/).

## Connect to Flapjack Cloud

1. Create an account at [cloud.flapjack.foo](https://cloud.flapjack.foo) and verify your email address.
2. Copy the application ID and API key from the Connect card in the console.
3. Install the official client:

```sh
npm install algoliasearch
```

Create the client with your credentials and the Flapjack Cloud hosts:

```js
import { algoliasearch } from 'algoliasearch';

const client = algoliasearch(process.env.FLAPJACK_APPLICATION_ID, process.env.FLAPJACK_API_KEY, {
  hosts: [
    { url: 'search.flapjack.foo', protocol: 'https', accept: 'readWrite' },
    { url: 'search-2.flapjack.foo', protocol: 'https', accept: 'read' },
    { url: 'search-3.flapjack.foo', protocol: 'https', accept: 'read' },
  ],
});
```

The `hosts` option is the only difference from an Algolia setup. It sends requests to the three Flapjack Cloud hosts over HTTPS.

A write that times out or gets no answer may still have been applied; check before sending it again.

## Index records

The first write to a new index name creates the index. There is nothing to set up in the console first.

New indexes on paid plans automatically get an HA pair, with a writer in one region and a follower in the other.

```js
const responses = await client.saveObjects({
  indexName: 'products',
  objects: [
    { objectID: 'p1', name: 'Trail Running Shoes', brand: 'Northpeak', category: 'Footwear', price: 129 },
    { objectID: 'p2', name: 'Road Running Shoes', brand: 'Northpeak', category: 'Footwear', price: 99 },
    { objectID: 'p3', name: 'Waterproof Hiking Jacket', brand: 'Alpenglow', category: 'Outerwear', price: 199 },
  ],
});

for (const { taskID } of responses) {
  await client.waitForTask({ indexName: 'products', taskID });
}
```

Writes are asynchronous. Each one returns a `taskID`, and the records are searchable once that task completes.

## Search

```js
const result = await client.searchSingleIndex({
  indexName: 'products',
  searchParams: { query: 'jacket' },
});

console.log(result.nbHits, result.hits);
```

## Next steps

- [Settings](/api/settings/): choose searchable attributes, facets and custom ranking.
- [Rules and synonyms](/api/rules-and-synonyms/): adjust how queries match.
- [InstantSearch.js](/guides/instantsearch/): build a search UI in the browser.
- [Migrate from Algolia](/migrate-from-algolia/): move an existing application.
- [Compatibility and limits](/compatibility-and-limits/): supported routes, features that are not supported yet, and plan limits.

## Self-hosted engine

The engine can also run on your own machine. A self-hosted engine has its own address and administrator credentials; Flapjack Cloud application IDs and API keys do not work with it. See [Self-Hosting](/guides/self-hosting/).

*Last verified: 2026-12-02 against Flapjack Cloud (engine v1.0.23).*
