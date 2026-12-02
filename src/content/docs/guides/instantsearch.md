---
title: InstantSearch.js
description: "Point an existing search UI at the hosted search endpoint."
lastUpdated: 2026-12-02
---

**Checked: 2026-12-02.** Hosted production: API `944db40`, engine `v1.0.23`.

**Scope: Flapjack Cloud.**

InstantSearch is a UI layer; its search client still needs the Cloud application ID, key and front-door host. Use the [official-client connection example](/migrate-from-algolia/).

```js
const searchClient = algoliasearch(applicationId, searchKey, {
  hosts: [{ url: 'search.flapjack.foo', protocol: 'https', accept: 'readWrite' }],
});
```

Use a search-only key for browser code. A browser must not receive a write-capable backend key. The cell accepts the multi-index query route used by search clients. This is not a claim that every InstantSearch widget or Algolia feature is supported: verify the widgets and settings your application uses against [Compatibility and limits](/compatibility-and-limits/).
