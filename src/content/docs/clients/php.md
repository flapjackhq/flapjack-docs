---
title: PHP Client
description: "Connect the official Algolia PHP client to Flapjack Cloud."
---

Use the official Algolia PHP client, version 4.55.1. Your application ID and API key are on the Connect card at [cloud.flapjack.foo](https://cloud.flapjack.foo).

```sh
composer require algolia/algoliasearch-client-php:4.55.1
```

## Connect

```php
<?php
require 'vendor/autoload.php';

use Algolia\AlgoliaSearch\Api\SearchClient;
use Algolia\AlgoliaSearch\Configuration\SearchConfig;

$config = SearchConfig::create(getenv('FLAPJACK_APPLICATION_ID'), getenv('FLAPJACK_API_KEY'));
$config->setHosts([
    'search.flapjack.foo',
    'search-2.flapjack.foo',
    'search-3.flapjack.foo',
]);
$client = SearchClient::createWithConfig($config);
```

The default write timeout is 30 seconds and needs no change. The client tries the hosts in the listed order. Three hosts let a write ride through the replacement of a server. High availability survives the loss of a server.

If a write gets no answer, the client sends it again. Saving a record, with or without an objectID, partial updates with plain values, deletes, settings, rules and synonyms are safe to send twice. An Increment, Decrement or Add operation can apply twice.

See [Migrate from Algolia](/migrate-from-algolia/) for the migration steps and [Compatibility and limits](/compatibility-and-limits/) for supported operations.

*Last verified: 2026-12-02 against Flapjack Cloud (engine v1.0.23).*
