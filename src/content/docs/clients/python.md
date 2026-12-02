---
title: Python Client
description: "Connect to Flapjack Cloud from Python with the official Algolia client or plain HTTP."
---

Flapjack Cloud implements the Algolia Search API, so Python applications use the official Algolia Python client with a custom host. There is no separate Flapjack client to install.

## Connection values

| Value | Where it comes from |
| --- | --- |
| Application ID | The Connect card in the console at [cloud.flapjack.foo](https://cloud.flapjack.foo) |
| API key | The same Connect card |
| Host | `search.flapjack.foo` |
| Scheme | `https` |

Set the host through the client's host configuration; Algolia's [client documentation](https://www.algolia.com/doc/libraries/sdk/install) covers installing and configuring the Python client.

Flapjack Cloud's end-to-end tests run the JavaScript client. The Python client uses the same Search API.

## Plain HTTP

You can also call the API without a client. This search uses the `requests` package:

```python
import os
import requests

response = requests.post(
    "https://search.flapjack.foo/1/indexes/products/query",
    headers={
        "X-Algolia-Application-Id": os.environ["FLAPJACK_APPLICATION_ID"],
        "X-Algolia-API-Key": os.environ["FLAPJACK_API_KEY"],
    },
    json={"query": "", "hitsPerPage": 5},
)
response.raise_for_status()
print(response.json()["nbHits"])
```

[API Overview](/api/overview/) covers authentication, tasks and errors, and [Compatibility and limits](/compatibility-and-limits/) lists the supported routes.

*Last verified: 2026-12-02 against Flapjack Cloud (engine v1.0.23).*
