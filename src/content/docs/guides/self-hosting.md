---
title: Self-Hosting
description: "Install and run the Flapjack engine on your own machine."
---

This page is about running the Flapjack engine yourself. A self-hosted engine is separate from Flapjack Cloud: it has its own address and its own credentials, and Flapjack Cloud application IDs and API keys do not work with it. For the hosted service, see [Flapjack Cloud](/guides/flapjack-cloud/).

The engine's source is available under the Elastic License 2.0 at [github.com/flapjackhq/flapjack](https://github.com/flapjackhq/flapjack).

## Install

The install script takes a version. This installs [v1.0.23](https://github.com/flapjackhq/flapjack/releases/tag/v1.0.23) and starts the engine:

```sh
curl -fsSL https://install.flapjack.foo | sh -s -- v1.0.23
flapjack --data-dir ./data --bind-addr 127.0.0.1:7700
```

The two flags show the defaults: the engine listens on `127.0.0.1:7700` and stores its data in `./data`.

The engine generates administrator credentials. Keep them private.

## Docker

The repository includes a Dockerfile at `engine/Dockerfile`. Build the image from the repository root:

```sh
docker build -f engine/Dockerfile -t flapjack .
```

## Operating the engine

When you self-host, you are responsible for networking, TLS, persistence and upgrades.

*Last verified: 2026-12-02 against Flapjack engine v1.0.23.*
