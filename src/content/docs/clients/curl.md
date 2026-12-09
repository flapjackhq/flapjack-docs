---
title: cURL Examples
description: "Search, write and check tasks on Flapjack Cloud with cURL."
---

These examples call Flapjack Cloud directly over HTTPS. Set `FLAPJACK_APPLICATION_ID` and `FLAPJACK_API_KEY` to the values from the Connect card in the console, and keep API keys out of shell history and shared logs.

## Search

```sh
curl --fail-with-body https://search.flapjack.foo/1/indexes/products/query \
  -H "X-Algolia-Application-Id: $FLAPJACK_APPLICATION_ID" \
  -H "X-Algolia-API-Key: $FLAPJACK_API_KEY" \
  -H 'Content-Type: application/json' \
  --data '{"query":"","hitsPerPage":5}'
```

## Write records

A write that times out or gets no answer may still have been applied; check before sending it again.

```sh
curl --fail-with-body https://search.flapjack.foo/1/indexes/products/batch \
  -H "X-Algolia-Application-Id: $FLAPJACK_APPLICATION_ID" \
  -H "X-Algolia-API-Key: $FLAPJACK_API_KEY" \
  -H 'Content-Type: application/json' \
  --data '{"requests":[{"action":"addObject","body":{"objectID":"example","name":"Example"}}]}'
```

The response contains a `taskID`. The write is visible to searches once that task completes.

## Check a task

```sh
curl --fail-with-body "https://search.flapjack.foo/1/indexes/products/task/$TASK_ID" \
  -H "X-Algolia-Application-Id: $FLAPJACK_APPLICATION_ID" \
  -H "X-Algolia-API-Key: $FLAPJACK_API_KEY"
```

## Other routes

Every route in [Supported routes](/compatibility-and-limits/#supported-routes) takes the same two headers. Request and response bodies follow the [Algolia Search API](https://www.algolia.com/doc/rest-api/search).

A self-hosted engine has its own address and credentials. Flapjack Cloud application IDs and API keys do not work with it; see [Self-Hosting](/guides/self-hosting/).

*Last verified: 2026-12-02 against Flapjack Cloud (engine v1.0.23).*
