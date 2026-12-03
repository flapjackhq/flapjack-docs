---
title: Python Client
description: "Connect the official Algolia Python client to Flapjack Cloud."
---

Use the official Algolia Python client, version 4.53.1. Your application ID and API key are on the Connect card at [cloud.flapjack.foo](https://cloud.flapjack.foo).

```sh
pip install algoliasearch==4.53.1
```

## Connect

```python
from algoliasearch.search.client import SearchClientSync
from algoliasearch.search.config import SearchConfig
from algoliasearch.http.hosts import Host, HostsCollection
import os

config = SearchConfig(os.environ["FLAPJACK_APPLICATION_ID"], os.environ["FLAPJACK_API_KEY"])
config.hosts = HostsCollection([
    Host("search.flapjack.foo"),
    Host("search-2.flapjack.foo"),
    Host("search-3.flapjack.foo"),
])
client = SearchClientSync.create_with_config(config)
```

The default write timeout is 30 seconds and needs no change. The client tries the hosts in the listed order. Three hosts let a write ride through the replacement of a server. High availability survives the loss of a server.

If a write gets no answer, the client sends it again. Saving a record, with or without an objectID, partial updates with plain values, deletes, settings, rules and synonyms are safe to send twice. An Increment, Decrement or Add operation can apply twice.

See [Migrate from Algolia](/migrate-from-algolia/) for the migration steps and [Compatibility and limits](/compatibility-and-limits/) for supported operations.

*Last verified: 2026-12-02 against Flapjack Cloud (engine v1.0.23).*
