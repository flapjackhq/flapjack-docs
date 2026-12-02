---
title: Flapjack Cloud
description: "Current hosted endpoints, region and published pricing."
lastUpdated: 2026-12-02
---

**Checked: 2026-12-02.** Hosted production: API `944db40`, engine `v1.0.23`.

**Scope: Flapjack Cloud.**

## Connect

Console: [cloud.flapjack.foo](https://cloud.flapjack.foo). Hosted search: `https://search.flapjack.foo`. Use your account's application ID and an API key with the permissions your application needs. The control-plane API at `https://api.flapjack.foo` is a different surface from the search endpoint.

## Region

The live customer region catalog lists only **us-east-1 — US East (N. Virginia)**. Its `managed_recovery` value is false. This documentation does not offer HA or nearest-region routing.

## Published pricing

The public [pricing page](https://cloud.flapjack.foo/pricing) shows a free tier of **3 indices**, **100,000 records**, **250 MB** hot storage and **50,000 searches/month**, with no minimum spend on the free plan.

Its published hot-storage rate is **$0.05/MB-month** and paid-plan minimum is **$15/month**. These are pricing facts, not a promise that paid activation is available: the billing page says **Paid plans coming soon** and does not provide a card form. Do not plan an automatic upgrade past the free limits.

See [Compatibility and limits](/compatibility-and-limits/) for request and record limits.
