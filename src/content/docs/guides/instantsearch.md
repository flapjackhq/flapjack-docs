---
title: InstantSearch.js
description: "Build a search UI on Flapjack Cloud with InstantSearch.js and the Algolia lite client."
---

[InstantSearch.js](https://www.algolia.com/doc/guides/building-search-ui/what-is-instantsearch/js) works with Flapjack Cloud when you give it a search client that lists the three Flapjack Cloud hosts.

## Before you start

- Create a frontend key in the console under **API Keys**. Use it in the browser, and keep keys that can write on your backend. A new key can take up to a minute to become active.
- Add the attributes you want to refine on to [`attributesForFaceting`](/api/settings/).

## Example

```sh
npm install algoliasearch instantsearch.js
```

```js
import instantsearch from 'instantsearch.js';
import { searchBox, hits, refinementList, pagination, configure } from 'instantsearch.js/es/widgets';
import { liteClient } from 'algoliasearch/lite';

const searchClient = liteClient(applicationId, frontendKey, {
  hosts: [
    { url: 'search.flapjack.foo', protocol: 'https', accept: 'readWrite' },
    { url: 'search-2.flapjack.foo', protocol: 'https', accept: 'readWrite' },
    { url: 'search-3.flapjack.foo', protocol: 'https', accept: 'readWrite' },
  ],
});

const search = instantsearch({ indexName: 'products', searchClient });

search.addWidgets([
  searchBox({ container: '#search', placeholder: 'Search products' }),
  hits({
    container: '#hits',
    templates: { item: (hit, { html }) => html`<span>${hit.name}</span>` },
  }),
  refinementList({ container: '#filters', attribute: 'category' }),
  pagination({ container: '#pages' }),
  configure({ hitsPerPage: 10 }),
]);

search.start();
```

The page needs elements with the ids `search`, `hits`, `filters` and `pages`.

The search client keeps its default timeouts. Sending a search twice does no harm, so a search should move to the next host quickly. To learn why the hosts are listed, see [Hosts](/clients/javascript/#hosts).

## Tested widgets

`searchBox`, `hits`, `refinementList`, `pagination` and `configure` are tested in a browser against Flapjack Cloud: results render, a refinement narrows them, and pagination moves to the next page.

`sortBy` switches between replica indexes, and replicas are not supported yet. See [Not supported yet](/compatibility-and-limits/#not-supported-yet).

*Last verified: 2026-12-02 against Flapjack Cloud (engine v1.0.23).*
