---
title: Python Client
description: "Hosted Python connection requirements."
lastUpdated: 2026-12-02
---

**Checked: 2026-12-02.** Hosted production: API `944db40`, engine `v1.0.23`.

**Scope: Flapjack Cloud.**

Use the official Algolia Python client and its documented host override. The hosted inputs are the same three values as for [JavaScript](/migrate-from-algolia/): your Cloud application ID, an appropriate Cloud API key and HTTPS host `search.flapjack.foo`.

```text
application ID: from your account's Connect card
API key: from your account's Connect card
host: search.flapjack.foo
scheme: https
```

This docs verification did not execute a Python client. Rather than publish an unverified transporter-internals example, this page links to the [official Python client](https://www.algolia.com/doc/libraries/python/) and records the [hosted compatibility boundary](/compatibility-and-limits/).
