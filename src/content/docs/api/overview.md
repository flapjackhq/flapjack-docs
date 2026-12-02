---
title: API Overview
description: "Base URL, authentication, tasks and errors for the Flapjack Cloud search API."
---

Flapjack Cloud implements the Algolia Search API. Requests and responses on the supported routes follow Algolia's format, so the official Algolia clients and the [Algolia Search API reference](https://www.algolia.com/doc/rest-api/search) apply. The differences are listed in [Compatibility and limits](/compatibility-and-limits/).

## Base URL

```text
https://search.flapjack.foo
```

All search and indexing requests go to this host over HTTPS.

## Authentication

Send your application ID and API key with every request:

```http
X-Algolia-Application-Id: YOUR_APPLICATION_ID
X-Algolia-API-Key: YOUR_API_KEY
```

Both values are on the Connect card in the console at [cloud.flapjack.foo](https://cloud.flapjack.foo). The application ID is specific to your account. The official clients set these headers for you.

Create and manage API keys in the console under **API Keys**. Use a frontend key in browser code and keep keys that can write on your backend.

## Routes

| Area | Routes | Page |
| --- | --- | --- |
| Search | `/query`, `/*/queries`, `/browse`, facet value search | [Search](/api/search/) |
| Records | `/batch`, single-record routes, `/clear`, `/deleteByQuery` | [Indexing](/api/indexing/) |
| Indexes | `GET /1/indexes`, delete, copy and move | [Index Management](/api/index-management/) |
| Settings | `/settings` | [Settings](/api/settings/) |
| Rules and synonyms | `/rules/...`, `/synonyms/...` | [Rules and Synonyms](/api/rules-and-synonyms/) |
| Tasks | `/task/{taskID}` | [Indexing](/api/indexing/#wait-for-a-task) |

The complete list is in [Supported routes](/compatibility-and-limits/#supported-routes).

## Index names

Index names belong to your account. Use the names you choose in every request; `listIndices` returns them unchanged. An index is created the first time you write to it.

## Tasks

Writes are asynchronous. A write returns a `taskID`; the change is visible to searches once that task completes. Wait with the client's `waitForTask`, or poll `GET /1/indexes/{indexName}/task/{taskID}`.

## Errors

| Status | Message | Meaning |
| --- | --- | --- |
| `403` | `Invalid Application-Id or API-Key` | The application ID and API key were not accepted. A request signed with a secured API key gets this response. |
| `400` | `not supported yet: replicas` | The settings update contains `replicas`. |
| `409` | `index_limit_reached` | The operation needs a new index and your account has none left. |

[Not supported yet](/compatibility-and-limits/#not-supported-yet) lists the operations that are rejected.

## Account API

The console uses a separate account API at `https://api.flapjack.foo`. It does not serve search or indexing requests.

*Last verified: 2026-12-02 against Flapjack Cloud (engine v1.0.23).*
