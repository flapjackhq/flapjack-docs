---
title: JavaScript Client
description: "Use the official algoliasearch package with Flapjack Cloud, in Node.js and in the browser."
---

Flapjack Cloud works with the official Algolia JavaScript client, `algoliasearch`. There is no separate Flapjack client to install.

## Install

```sh
npm install algoliasearch
```

These docs use version 5 of the client. The earlier API examples were run with `algoliasearch` 5.64.0; the connection configuration below uses 5.65.1.

## Connect

```js
import { algoliasearch } from 'algoliasearch';

const client = algoliasearch(process.env.FLAPJACK_APPLICATION_ID, process.env.FLAPJACK_API_KEY, {
  hosts: [
    { url: 'search.flapjack.foo', protocol: 'https', accept: 'readWrite' },
    { url: 'search-2.flapjack.foo', protocol: 'https', accept: 'readWrite' },
    { url: 'search-3.flapjack.foo', protocol: 'https', accept: 'readWrite' },
  ],
  timeouts: { connect: 20000, read: 5000, write: 30000 },
});
```

Your application ID and API key are on the Connect card in the console at [cloud.flapjack.foo](https://cloud.flapjack.foo).

The connection above uses JavaScript client 5.65.1. Its default first-response wait is 2 seconds on Node.js. A slow write is sent again on the next host, or fails with one host even though it arrived. The `timeouts` setting raises that first wait to 20 seconds. A service that needs fast search failover can use a separate search-only client with default timeouts. With these settings, three silent hosts take up to 200 seconds in total.

If a write gets no answer, the client sends it again. Saving a record, with or without an objectID, partial updates with plain values, deletes, settings, rules and synonyms are safe to send twice. An Increment, Decrement or Add operation can apply twice.

## Use the client

Every method below is tested against Flapjack Cloud. Each links to an example.

| Method | Use |
| --- | --- |
| [`saveObjects`](/api/indexing/#add-or-update-records) | Add or update records |
| [`replaceAllObjects`](/api/indexing/#replace-all-records) | Replace all records in an index |
| [`waitForTask`](/api/indexing/#wait-for-a-task) | Wait for a write to finish |
| [`searchSingleIndex`](/api/search/#search-an-index) | Search an index |
| [`searchForFacetValues`](/api/search/#search-facet-values) | Search facet values |
| [`browseObjects`](/api/search/#browse-all-records) | Read every record |
| [`setSettings`](/api/settings/#change-settings) | Change index settings |
| [`saveSynonyms`](/api/rules-and-synonyms/#synonyms) | Save synonyms |
| [`saveRules`](/api/rules-and-synonyms/#rules) | Save rules |
| [`listIndices`](/api/index-management/#list-indexes) | List indexes |

## In the browser

Browser code only needs to search, so use the lite client and a frontend key. Create the key in the console under **API Keys**.

```js
import { liteClient } from 'algoliasearch/lite';

const searchClient = liteClient(applicationId, frontendKey, {
  hosts: [
    { url: 'search.flapjack.foo', protocol: 'https', accept: 'readWrite' },
    { url: 'search-2.flapjack.foo', protocol: 'https', accept: 'readWrite' },
    { url: 'search-3.flapjack.foo', protocol: 'https', accept: 'readWrite' },
  ],
});
```

Keep keys that can write on your backend. To build a search UI with this client, see [InstantSearch.js](/guides/instantsearch/).

## Version 4

Version 4 of the client (4.27.0) is tested for search and for `saveObjects`. Its host option uses a numeric `accept` value:

```js
import algoliasearch from 'algoliasearch';

const client = algoliasearch(applicationId, apiKey, {
  hosts: [
    { url: 'search.flapjack.foo', protocol: 'https', accept: 3 },
    { url: 'search-2.flapjack.foo', protocol: 'https', accept: 3 },
    { url: 'search-3.flapjack.foo', protocol: 'https', accept: 3 },
  ],
  timeouts: { connect: 20, read: 5, write: 30 },
});

const { results } = await client.search([
  { indexName: 'products', params: { query: 'bottle' } },
]);

await client.initIndex('products').saveObjects(records).wait();
```

*Last verified: 2026-12-02 against Flapjack Cloud (engine v1.0.23).*
