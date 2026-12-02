---
title: API Overview
description: "Two separate surfaces: hosted search and account control."
lastUpdated: 2026-12-02
---

**Checked: 2026-12-02.** Hosted production: API `944db40`, engine `v1.0.23`.

**Scope: Flapjack Cloud.**

## Search endpoint

`https://search.flapjack.foo` serves the accepted Algolia-compatible routes. Use the official clients with your Cloud account's application ID and API key. The cell translates account-owned index names; do not construct physical engine index names.

## Account control

`https://api.flapjack.foo` serves account and console operations. It is not a substitute search host. The console is at [cloud.flapjack.foo](https://cloud.flapjack.foo).

The [Compatibility and limits](/compatibility-and-limits/) page lists the actual cell route families. The engine's full OpenAPI contains additional direct-engine routes and must not be treated as the hosted front-door specification.
