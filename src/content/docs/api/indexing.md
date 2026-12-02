---
title: Indexing API
description: "Hosted writes and asynchronous task completion."
lastUpdated: 2026-12-02
---

**Checked: 2026-12-02.** Hosted production: API `944db40`, engine `v1.0.23`.

**Scope: Flapjack Cloud.**

Use a backend key with write permissions and the hosted front door. The classifier accepts single-index batch writes and object writes; it does not accept the cross-index batch route.

```http
POST /1/indexes/{indexName}/batch
Content-Type: application/json

{"requests":[{"action":"addObject","body":{"objectID":"example","name":"Example"}}]}
```

Supply the account's Algolia authentication headers too. A successful mutation returns a task; poll `GET /1/indexes/{indexName}/task/{taskID}` or use the official client's `waitForTask` before relying on its result.

The request body limit for mutations is 10,485,760 bytes. The engine's default serialized-record limit is 100,000 bytes; a request fitting the batch limit can still contain an oversized record. See [Compatibility and limits](/compatibility-and-limits/).

This documentation check read existing demo data only; it did not create or delete records to re-test writes.
