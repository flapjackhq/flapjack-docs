---
title: Migrate from Algolia
description: "The hosted connection changes: application ID, API key and hosts."
lastUpdated: 2026-12-02
---

**Checked: 2026-12-02.** Hosted production: API `944db40`, engine `v1.0.23`.

**Scope: Flapjack Cloud.**

## The connection diff

Keep the official Algolia client. Replace its application ID with your Cloud account's application ID, replace its key with a Cloud API key, and set `hosts` to the hosted search front door.

Copy your own credentials from the Connect card at [cloud.flapjack.foo](https://cloud.flapjack.foo); do not use the engine administrator key or another account's application ID. Keep a write-capable key on the backend.

```js
import { algoliasearch } from 'algoliasearch';

const client = algoliasearch(process.env.FLAPJACK_APPLICATION_ID, process.env.FLAPJACK_API_KEY, {
  hosts: [{ url: 'search.flapjack.foo', protocol: 'https', accept: 'readWrite' }],
});

const result = await client.searchSingleIndex({
  indexName: 'products',
  searchParams: { query: '', hitsPerPage: 5 },
});
console.log(result.nbHits);
```

This exact search was executed with `algoliasearch` 5.64.0 against a production demo account on the date above: 50 total records, five returned. The example reads an existing `products` index and creates no data. Use the name of an index you have already populated.

## Compatibility

Changing the connection does not establish complete Algolia feature parity. Read the [supported routes, refusals and limits](/compatibility-and-limits/). In particular, key administration and secured search keys are not front-door capabilities.

Data loading and task polling use the [Indexing API](/api/indexing/); settings use the [Settings API](/api/settings/). Verify your own record counts, facets and results before switching an application.

## Other migration guides

The [Typesense migration guide](/migrate-from-typesense/) and [Meilisearch migration guide](/migrate-from-meilisearch/) are being prepared separately. These links reserve their destinations; this update does not supply those guides.
