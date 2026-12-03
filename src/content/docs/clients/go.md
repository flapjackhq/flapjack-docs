---
title: Go Client
description: "Connect the official Algolia Go client to Flapjack Cloud."
---

Use the official Algolia Go client, version 4.53.1. Your application ID and API key are on the Connect card at [cloud.flapjack.foo](https://cloud.flapjack.foo).

```sh
go get github.com/algolia/algoliasearch-client-go/v4@v4.53.1
```

## Connect

```go
package main

import (
    "os"

    "github.com/algolia/algoliasearch-client-go/v4/algolia/call"
    "github.com/algolia/algoliasearch-client-go/v4/algolia/search"
    "github.com/algolia/algoliasearch-client-go/v4/algolia/transport"
)

func main() {
    client, err := search.NewClientWithConfig(search.SearchConfiguration{
        Configuration: transport.Configuration{
            AppID: os.Getenv("FLAPJACK_APPLICATION_ID"),
            ApiKey: os.Getenv("FLAPJACK_API_KEY"),
            Hosts: []transport.StatefulHost{
                transport.NewStatefulHost("https", "search.flapjack.foo", call.IsReadWrite),
                transport.NewStatefulHost("https", "search-2.flapjack.foo", call.IsReadWrite),
                transport.NewStatefulHost("https", "search-3.flapjack.foo", call.IsReadWrite),
            },
        },
    })
    if err != nil { panic(err) }
    _ = client // Use this client for your Search API calls.
}
```

The default write timeout is 30 seconds and needs no change. The client tries the hosts in the listed order. Three hosts let a write ride through the replacement of a server. High availability survives the loss of a server.

If a write gets no answer, the client sends it again. Saving a record, with or without an objectID, partial updates with plain values, deletes, settings, rules and synonyms are safe to send twice. An Increment, Decrement or Add operation can apply twice.

See [Migrate from Algolia](/migrate-from-algolia/) for the migration steps and [Compatibility and limits](/compatibility-and-limits/) for supported operations.

*Last verified: 2026-12-02 against Flapjack Cloud (engine v1.0.23).*
