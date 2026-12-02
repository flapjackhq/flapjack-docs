---
title: JavaScript Client
description: "Use the official Algolia JavaScript client with Cloud credentials."
lastUpdated: 2026-12-02
---

**Checked: 2026-12-02.** Hosted production: API `944db40`, engine `v1.0.23`.

**Scope: Flapjack Cloud.**

Use the official `algoliasearch` package. The [migration page](/migrate-from-algolia/) contains the connection sample executed with version 5.64.0 against production.

```sh
npm install algoliasearch
```

Configure the account application ID, account API key and `search.flapjack.foo` host. The backend client can send permitted writes; browser code should use a search-only key. Do not use a Flapjack-branded SDK as a requirement for the hosted service.

The readonly check exercised search, settings, facets, synonym search and rule search. Check [Compatibility and limits](/compatibility-and-limits/) for the operations the cell refuses.
