---
title: Migrate from Algolia
description: "Keep the official Algolia client and change three values: application ID, API key and hosts."
---

Flapjack Cloud implements the Algolia Search API. To move an application, keep the official Algolia client and change three values: the application ID, the API key and the hosts.

## Change the connection

Copy your application ID and API key from the Connect card at [cloud.flapjack.foo](https://cloud.flapjack.foo). Then list all three Flapjack Cloud hosts. With the JavaScript client on Node.js, also set `timeouts`, as explained below.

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

const result = await client.searchSingleIndex({
  indexName: 'products',
  searchParams: { query: '', hitsPerPage: 5 },
});
console.log(result.nbHits);
```

Replace `products` with one of your own indexes. This search was run with `algoliasearch` 5.64.0 and a single host against a 50-record `products` index on Flapjack Cloud, and returned five hits. The three hosts and the `timeouts` setting were checked with version 5.65.1.

Version 4 of the JavaScript client works too; see [JavaScript Client](/clients/javascript/#version-4). For Python, PHP, Ruby and Go, list the same three hosts in the client's hosts option; see [Python](/clients/python/), [PHP](/clients/php/), [Ruby](/clients/ruby/) and [Go](/clients/go/).

### Hosts

A host is an address that the client sends requests to. The client tries the hosts in the order you list them. One host still works. Three hosts let a write get through while a server is being replaced. High availability survives the loss of a server.

### Timeouts

By default, on Node.js, the JavaScript client waits only 2 seconds for the first response. A write that takes longer is sent again to the next host, although it arrived. If you list only one host, the call fails instead. The `timeouts` setting in the example raises that first wait to 20 seconds. [Timeouts](/clients/javascript/#timeouts) on the JavaScript page explains what this costs and when to use a second client for searches.

Python, PHP, Ruby and Go wait up to 30 seconds for a write by default. You do not need to change their timeouts.

### Writes that are sent twice

If a write gets no answer, the client sends it again. Saving a record, with or without an objectID, partial updates with plain values, deletes, settings, rules and synonyms are safe to send twice. An Increment, Decrement or Add operation can apply twice.

## Move your data

Flapjack Cloud creates an index the first time you write to it, so you can load data with the calls you already use: `saveObjects` to add records, `replaceAllObjects` to swap the full contents of an index, and `waitForTask` to wait for either. [Copy records from Algolia](/api/indexing/#copy-records-from-algolia) shows a script that reads an Algolia index and writes it to Flapjack Cloud.

Then apply your index configuration:

- [Settings](/api/settings/) with `setSettings`.
- [Rules and synonyms](/api/rules-and-synonyms/) with `saveRules` and `saveSynonyms`.

## Update your frontend

Create a frontend key in the console under **API Keys** and use it in browser code in place of your Algolia search-only key. Keep keys that can write on your backend. If you use InstantSearch.js, pass it a client configured with the same `hosts` value; see [InstantSearch.js](/guides/instantsearch/).

## Compatibility

Indexing, search, facets, filters, highlighting, browsing, settings, rules, synonyms and task polling work through the same client methods you use with Algolia. Search results for typo tolerance, prefix matching, filtering, faceting, highlighting and custom ranking are tested against results recorded from Algolia.

Some Algolia features are not supported yet. Before you switch, check your application against [Compatibility and limits](/compatibility-and-limits/): it lists the supported routes, the tested client methods, the features that are not supported yet, and the plan and request limits.

*Last verified: 2026-12-02 against Flapjack Cloud (engine v1.0.23).*
