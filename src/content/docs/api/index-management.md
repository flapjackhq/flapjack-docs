---
title: Index Management API
description: "Hosted index routes and account boundaries."
lastUpdated: 2026-12-02
---

**Checked: 2026-12-02.** Hosted production: API `944db40`, engine `v1.0.23`.

**Scope: Flapjack Cloud.**

## Index routes

The cell accepts `GET /1/indexes` to list the account's indexes, single-index object writes, and `DELETE /1/indexes/{indexName}`. Index-level operations include `/clear` and `/operation`; admission to a route does not guarantee acceptance of every operation payload.

Use the logical index name shown in your console. Cloud accounts and keys remain control-plane resources, not direct-engine administrator resources. Do not call `/1/keys` on the hosted search front door; that route is refused.

Read the complete [accepted-route inventory](/compatibility-and-limits/#accepted-route-inventory) before relying on an index operation. Destructive examples are deliberately omitted from this read-only verification update.
