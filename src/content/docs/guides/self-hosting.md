---
title: Self-Hosting
description: "Local engine installation is separate from the hosted service."
lastUpdated: 2026-12-02
---

**Checked: 2026-12-02.** Hosted production: API `944db40`, engine `v1.0.23`.

**Scope: self-hosted engine.**

These instructions are for a local engine you operate, not Flapjack Cloud.

## Install a pinned engine

The [public release](https://github.com/flapjackhq/flapjack/releases/tag/v1.0.23) contains the v1.0.23 engine. The repository's `engine/install.sh` accepts a version argument and uses `flapjackhq/flapjack` as its default release repository:

```sh
curl -fsSL https://install.flapjack.foo | sh -s -- v1.0.23
flapjack --data-dir ./data --bind-addr 127.0.0.1:7700
```

The CLI's native default bind address is `127.0.0.1:7700`; its default data directory is `./data`. Keep generated administrator credentials private. Cloud application IDs and keys do not authenticate this separate installation.

## Docker

The source tree includes `engine/Dockerfile`. Build it from the repository root if you need a container build. This page makes no claim about an unverified prebuilt container tag.

Self-hosted operators own networking, TLS, persistence and upgrades. The hosted connection instructions use HTTPS at `search.flapjack.foo` instead; see [Flapjack Cloud](/guides/flapjack-cloud/).
