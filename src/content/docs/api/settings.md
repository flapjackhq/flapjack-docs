---
title: Settings API
description: "Read and update settings on the hosted search endpoint."
lastUpdated: 2026-12-02
---

**Checked: 2026-12-02.** Hosted production: API `944db40`, engine `v1.0.23`.

**Scope: Flapjack Cloud.**

## Read settings

The cell accepts `GET /1/indexes/{indexName}/settings`. The official JavaScript client's `getSettings` read was checked against the populated production demo index on the date above.

## Update settings

The classifier accepts `PUT /1/indexes/{indexName}/settings` and the compatible POST form. Supported settings include `searchableAttributes`, `attributesForFaceting` and `customRanking`; read back your actual settings after an update and wait for its task before searching.

The v1.0.23 ranking implementation orders numeric custom-ranking values with the configured ascending or descending direction and uses the next ranking field to break ties. This statement is source-checked, not a new production write test in this docs task.

Replicas settings are refused today (`400`, `not supported yet: replicas`). Sorted replicas and HA are not hosted capabilities in this checked version. See [Compatibility and limits](/compatibility-and-limits/).
