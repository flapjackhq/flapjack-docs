---
title: cURL Examples
description: "A read-only hosted search request."
lastUpdated: 2026-12-02
---

**Checked: 2026-12-02.** Hosted production: API `944db40`, engine `v1.0.23`.

**Scope: Flapjack Cloud.**

The hosted front door accepts the Algolia authentication headers and query route below. Set the variables to your own account's values. Keep keys out of shell history and shared logs.

```sh
curl --fail-with-body https://search.flapjack.foo/1/indexes/products/query \
  -H "X-Algolia-Application-Id: $FLAPJACK_APPLICATION_ID" \
  -H "X-Algolia-API-Key: $FLAPJACK_API_KEY" \
  -H 'Content-Type: application/json' \
  --data '{"query":"","hitsPerPage":5}'
```

The equivalent request was executed with the official JavaScript client in the [Algolia connection sample](/migrate-from-algolia/). This cURL form was checked against the cell's request parser, rather than run with credentials in a command line.

For a self-hosted local listener, use the address and credentials of that installation; do not assume a Cloud key or application ID applies to it.
