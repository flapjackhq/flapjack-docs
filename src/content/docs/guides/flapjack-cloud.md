---
title: Flapjack Cloud
description: "The hosted Flapjack service: endpoints, console, region and pricing."
---

Flapjack Cloud is the hosted Flapjack service. You get an application ID and API keys, and you send search and indexing requests with the official Algolia clients.

## Endpoints

| Purpose | Address |
| --- | --- |
| Console and sign-up | [cloud.flapjack.foo](https://cloud.flapjack.foo) |
| Search and indexing | `https://search.flapjack.foo` |

[Getting Started](/getting-started/) shows how to connect. The console itself uses a separate account API at `https://api.flapjack.foo`, which does not serve search or indexing requests.

## Console

In the console you can:

- Copy your application ID and API key from the Connect card.
- Create API keys under **API Keys**, including a frontend key for browser code.
- View and delete indexes under **Indexes**.
- Delete your account under **Account**.

You do not need the console to create an index. The first write through the API creates it.

## Regions and high availability

Flapjack Cloud uses **us-east-1**, US East (N. Virginia), and **eu-west-1**, Europe (Ireland), for HA pairs.

New indexes on paid plans automatically get an HA pair, with a writer in one region and a follower in the other.

*Paid HA checked 2026-12-03 against engine v1.0.26.*

## Pricing

The free tier has no minimum spend and includes:

| Free tier | Limit |
| --- | --- |
| Indexes | 3 |
| Records | 100,000 |
| Hot storage | 250 MB |
| Searches | 50,000 per month |

The published rate for hot storage is **$0.05/MB-month**, and paid plans have a **$15/month** minimum. Paid plans are coming soon and cannot be activated yet, so plan your usage within the free tier. The [pricing page](https://cloud.flapjack.foo/pricing) has the current figures.

Request and record size limits are in [Compatibility and limits](/compatibility-and-limits/).

*Last verified: 2026-12-02 against Flapjack Cloud (engine v1.0.23).*
