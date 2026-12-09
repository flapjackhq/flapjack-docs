---
title: PHP Client
description: "Connect the official Algolia PHP client to Flapjack Cloud."
---

Flapjack Cloud works with the official Algolia PHP client. There is no separate Flapjack client to install.

## Install

These steps use version 4.55.1 of the client.

```sh
composer require algolia/algoliasearch-client-php:4.55.1
```

## Connect

```php
<?php
require 'vendor/autoload.php';

use Algolia\AlgoliaSearch\Algolia;
use Algolia\AlgoliaSearch\Api\SearchClient;
use Algolia\AlgoliaSearch\RetryStrategy\ApiWrapper;
use Algolia\AlgoliaSearch\RetryStrategy\ClusterHosts;
use Algolia\AlgoliaSearch\Configuration\SearchConfig;

$config = SearchConfig::create(getenv('FLAPJACK_APPLICATION_ID'), getenv('FLAPJACK_API_KEY'));
$hosts = ClusterHosts::create([
    'search.flapjack.foo',
    'search-2.flapjack.foo',
    'search-3.flapjack.foo',
], ['search.flapjack.foo']);
$client = new SearchClient(new ApiWrapper(Algolia::getHttpClient(), $config, $hosts), $config);
```

Your application ID and API key are on the Connect card in the console at [cloud.flapjack.foo](https://cloud.flapjack.foo). The example reads them from the environment variables `FLAPJACK_APPLICATION_ID` and `FLAPJACK_API_KEY`.

## Hosts

The primary host handles writes. Searches can use all three hosts in the listed order; if one does not answer or returns a server error, the client tries the next read host.

## Timeouts

A write that times out or gets no answer may still have been applied; check before sending it again.

By default, the client waits up to 30 seconds for a write. You do not need to change it.

## Writes that are sent twice

If a write gets no answer and multiple write hosts are configured, the client sends it again. Saving a record, with or without an objectID, partial updates with plain values, deletes, settings, rules and synonyms are safe to send twice. An Increment, Decrement or Add operation can apply twice.

## Next steps

- [Migrate from Algolia](/migrate-from-algolia/): move your data, settings, rules and synonyms.
- [Compatibility and limits](/compatibility-and-limits/): supported operations, features that are not supported yet, and limits.

*Last verified: 2026-12-03 against Flapjack Cloud (engine v1.0.26).*
