---
title: Ruby Client
description: "Connect the official Algolia Ruby client to Flapjack Cloud."
---

Flapjack Cloud works with the official Algolia Ruby client. There is no separate Flapjack client to install.

## Install

These steps use version 3.51.1 of the client.

```sh
gem install algolia -v 3.51.1
```

## Connect

```ruby
require 'algolia'

writer_hosts = [Algolia::Transport::StatefulHost.new('search.flapjack.foo')]
writer_config = Algolia::Configuration.new(
  ENV.fetch('FLAPJACK_APPLICATION_ID'), ENV.fetch('FLAPJACK_API_KEY'), writer_hosts, 'Search'
)
writer = Algolia::SearchClient.create_with_config(writer_config)

search_hosts = [
  Algolia::Transport::StatefulHost.new('search.flapjack.foo', accept: CallType::READ),
  Algolia::Transport::StatefulHost.new('search-2.flapjack.foo', accept: CallType::READ),
  Algolia::Transport::StatefulHost.new('search-3.flapjack.foo', accept: CallType::READ),
]
search_config = Algolia::Configuration.new(
  ENV.fetch('FLAPJACK_APPLICATION_ID'), ENV.fetch('FLAPJACK_API_KEY'), search_hosts, 'Search'
)
# Use searcher only for searches: a write on it tries all three hosts.
searcher = Algolia::SearchClient.create_with_config(search_config)
```

Your application ID and API key are on the Connect card in the console at [cloud.flapjack.foo](https://cloud.flapjack.foo). The example reads them from the environment variables `FLAPJACK_APPLICATION_ID` and `FLAPJACK_API_KEY`.

## Hosts

Use `writer` for writes; it lists only the primary host. Use `searcher` for searches; it can try all three hosts in the listed order. The two clients keep separate host lists even when a host is marked down.

## Timeouts

A write that times out or gets no answer may still have been applied; check before sending it again.

By default, the client waits up to 30 seconds for a write. You do not need to change it.

## Writes that are sent twice

If a write gets no answer and multiple write hosts are configured, the client sends it again. Saving a record, with or without an objectID, partial updates with plain values, deletes, settings, rules and synonyms are safe to send twice. An Increment, Decrement or Add operation can apply twice.

## Next steps

- [Migrate from Algolia](/migrate-from-algolia/): move your data, settings, rules and synonyms.
- [Compatibility and limits](/compatibility-and-limits/): supported operations, features that are not supported yet, and limits.

*Last verified: 2026-12-03 against Flapjack Cloud (engine v1.0.26).*
