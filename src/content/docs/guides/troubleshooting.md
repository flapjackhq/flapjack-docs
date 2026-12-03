---
title: Troubleshooting
description: "Fix common connection, API key, indexing and compatibility problems on Flapjack Cloud."
---

This page covers Flapjack Cloud. For a self-hosted engine, check the address and credentials of your own installation; see [Self-Hosting](/guides/self-hosting/).

## Connection refused

Requests to Flapjack Cloud go to `search.flapjack.foo`, `search-2.flapjack.foo` and `search-3.flapjack.foo` over HTTPS. Check the `hosts` option of your client:

```js
hosts: [
  { url: 'search.flapjack.foo', protocol: 'https', accept: 'readWrite' },
  { url: 'search-2.flapjack.foo', protocol: 'https', accept: 'readWrite' },
  { url: 'search-3.flapjack.foo', protocol: 'https', accept: 'readWrite' },
]
```

A local address or port `7700` belongs to a self-hosted engine, not to Flapjack Cloud.

## Invalid API key

A `403` with `Invalid Application-Id or API-Key` means the credentials were not accepted. Check that:

- The application ID and the API key come from the same Flapjack Cloud account. Both are on the Connect card in the console, and Flapjack Cloud API keys start with `fjc_live_`.
- You are not sending Algolia credentials, or the administrator key of a self-hosted engine.
- The key is not a secured API key. Secured API keys are not supported yet.
- The key is not brand new. A newly created key can take up to a minute to become active.

If you call the API without a client, send both headers: `X-Algolia-Application-Id` and `X-Algolia-API-Key`.

## Batch import succeeds but search returns nothing

Writes are asynchronous. A successful response to a batch means the write was accepted, not that the records are searchable yet. Wait for every returned `taskID` with `waitForTask` before you search; see [Wait for a task](/api/indexing/#wait-for-a-task).

If records are still missing, check them against the [request and record size limits](/compatibility-and-limits/#request-limits).

## "not supported yet" errors

An error message that contains `not supported yet:` means the operation is on the list in [Not supported yet](/compatibility-and-limits/#not-supported-yet). One example is a settings update that includes `replicas`. Remove the unsupported part of the request; do not treat the error as a success.

## index_limit_reached

A `409` with `index_limit_reached` means the operation needs a new index and your account has none left. `replaceAllObjects` needs one free index for its temporary copy. Delete an index you no longer need, or keep one slot free. See [Plan limits](/compatibility-and-limits/#plan-limits).

## InstantSearch shows no results

- Create the search client with the `hosts` option, as in [InstantSearch.js](/guides/instantsearch/).
- Check that `indexName` matches an index in your account.
- For `refinementList`, add the attribute to `attributesForFaceting`.
- `sortBy` needs replica indexes, which are not supported yet.

## Python and other clients

Every official Algolia client needs the same three values: your application ID, your API key and the host `search.flapjack.foo`. See [Python Client](/clients/python/).

## Health check

`https://search.flapjack.foo/health/ready` reports whether the search endpoint is ready to accept requests. It does not report the engine version or the state of a particular index.

*Last verified: 2026-12-02 against Flapjack Cloud (engine v1.0.23).*
