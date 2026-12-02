---
title: Troubleshooting
description: "Distinguish hosted credentials and endpoints from a local engine."
lastUpdated: 2026-12-02
---

**Checked: 2026-12-02.** Hosted production: API `944db40`, engine `v1.0.23`.

**Scope: Flapjack Cloud.**

## Connection refused

For hosted service requests, use HTTPS at `search.flapjack.foo`, not a local engine port or VM address. For a local engine, check the listener you configured in [Self-Hosting](/guides/self-hosting/).

## Invalid API key

Use the application ID and API key from the same Cloud account. The front door reads `X-Algolia-Application-Id` and `X-Algolia-API-Key`; control-plane bearer tokens and node administrator keys are different credentials. An invalid or mismatched search credential is refused.

## Batch import

Wait for the returned task on the index before checking results. Do not assume a returned task means the data is searchable. Check the [request and record limits](/compatibility-and-limits/) and test your existing index settings.

## Unsupported operations

A route accepted by the cell can still reject a setting or payload. Replicas settings currently return `400` with `not supported yet: replicas`. Do not replace this error with a fallback that assumes a replica was created.

For InstantSearch and Python clients, use their official host configuration rather than a Flapjack-specific SDK. This update does not claim an unexecuted Python or browser UI walkthrough.

## Health check

The front door's `/health/ready` is an ingress readiness check; it does not report the engine version or establish that a particular index is ready.
