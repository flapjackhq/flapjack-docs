---
title: JavaScript Client
description: "Use the official algoliasearch package with Flapjack Cloud, in Node.js and in the browser."
---

Flapjack Cloud works with the official Algolia JavaScript client, `algoliasearch`. There is no separate Flapjack client to install.

## Install

These docs use version 5 of the client.

```sh
npm install algoliasearch
```

The connection example below was checked with version 5.65.1. The method examples linked from this page were run with version 5.64.0.

## Connect

```js
import { algoliasearch } from 'algoliasearch';

const client = algoliasearch(process.env.FLAPJACK_APPLICATION_ID, process.env.FLAPJACK_API_KEY, {
  hosts: [
    { url: 'search.flapjack.foo', protocol: 'https', accept: 'readWrite' },
    { url: 'search-2.flapjack.foo', protocol: 'https', accept: 'read' },
    { url: 'search-3.flapjack.foo', protocol: 'https', accept: 'read' },
  ],
  timeouts: { connect: 20000, read: 5000, write: 30000 },
});
```

Your application ID and API key are on the Connect card in the console at [cloud.flapjack.foo](https://cloud.flapjack.foo). The example reads them from the environment variables `FLAPJACK_APPLICATION_ID` and `FLAPJACK_API_KEY`.

## Hosts

The primary host handles writes. Searches can use all three hosts in the listed order; if one does not answer or returns a server error, the client tries the next read host.

## Timeouts

A write that times out or gets no answer may still have been applied; check before sending it again.

By default, on Node.js, the JavaScript client waits 2 seconds for the first response. A write can take longer than this wait. The example sets `connect: 20000` to wait up to 20 seconds for that first response. These timeout values are milliseconds.

A write uses only the primary host. Searches can use all three hosts. With these timeouts a search can wait up to 20, 80 and 100 seconds across the three hosts. For faster search fallback, use a separate search-only client with the default timeouts, as shown below.

## Writes that are sent twice

If a write gets no answer and multiple write hosts are configured, the client sends it again. Saving a record, with or without an objectID, partial updates with plain values, deletes, settings, rules and synonyms are safe to send twice. An Increment, Decrement or Add operation can apply twice.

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
    { url: 'search-2.flapjack.foo', protocol: 'https', accept: 'read' },
    { url: 'search-3.flapjack.foo', protocol: 'https', accept: 'read' },
  ],
});
```

This client keeps its default timeouts. Sending a search twice does no harm, so a search should move to the next host quickly.

Keep keys that can write on your backend. To build a search UI with this client, see [InstantSearch.js](/guides/instantsearch/).

## Version 4

Version 4 of the client (4.27.0) is tested for search and for `saveObjects`. Its host option uses a numeric `accept` value, and it takes `timeouts` in seconds, not milliseconds:

```js
import algoliasearch from 'algoliasearch';

const client = algoliasearch(applicationId, apiKey, {
  hosts: [
    { url: 'search.flapjack.foo', protocol: 'https', accept: 3 },
    { url: 'search-2.flapjack.foo', protocol: 'https', accept: 1 },
    { url: 'search-3.flapjack.foo', protocol: 'https', accept: 1 },
  ],
  timeouts: { connect: 20, read: 5, write: 30 },
});

const { results } = await client.search([
  { indexName: 'products', params: { query: 'bottle' } },
]);

await client.initIndex('products').saveObjects(records).wait();
```

*Last verified: 2026-12-02 against Flapjack Cloud (engine v1.0.23).*
