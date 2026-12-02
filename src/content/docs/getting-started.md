---
title: Getting Started
description: "Connect to the hosted service or choose the self-hosted engine."
lastUpdated: 2026-12-02
---

**Checked: 2026-12-02.** Hosted production: API `944db40`, engine `v1.0.23`.

**Scope: Flapjack Cloud.**

## Hosted service

Open [cloud.flapjack.foo](https://cloud.flapjack.foo). Use the application ID and API key from your own account's Connect card. The application ID is account-specific; use the displayed value.

The hosted search endpoint is `https://search.flapjack.foo`. Do not use a VM address or port 7700 for Flapjack Cloud.

Use the official `algoliasearch` JavaScript package. Follow the [executed connection example](/migrate-from-algolia/), then check [Compatibility and limits](/compatibility-and-limits/) before moving an existing application.

## Self-hosted engine

If you want to run the engine yourself, use [Self-Hosting](/guides/self-hosting/). Its local listener, installation and administrator credentials are separate from your Cloud account.
