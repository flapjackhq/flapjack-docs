---
title: Search API
description: "Search an index, filter and facet results, search facet values, and browse records on Flapjack Cloud."
---

Search requests follow the Algolia Search API. Parameters and response fields are documented in Algolia's [search parameter reference](https://www.algolia.com/doc/api-reference/api-parameters); this page shows the operations tested against Flapjack Cloud. The examples use the client from [Getting Started](/getting-started/).

## Search an index

```js
const result = await client.searchSingleIndex({
  indexName: 'products',
  searchParams: { query: 'jacket', hitsPerPage: 5 },
});

console.log(result.nbHits);
for (const hit of result.hits) {
  console.log(hit.objectID, hit._highlightResult.name.value);
}
```

The response contains the matching records in `hits` and the total number of matches in `nbHits`. Each hit carries `_highlightResult`, with matched words wrapped in `<em>` tags, for example `Waterproof Hiking <em>Jacket</em>`.

The same request over HTTP:

```http
POST /1/indexes/{indexName}/query
X-Algolia-Application-Id: YOUR_APPLICATION_ID
X-Algolia-API-Key: YOUR_API_KEY
Content-Type: application/json

{"query":"","hitsPerPage":5}
```

## Filter results

Filters use Algolia's filter syntax. Declare the attributes you filter on in [`attributesForFaceting`](/api/settings/).

```js
const result = await client.searchSingleIndex({
  indexName: 'products',
  searchParams: { query: '', filters: 'brand:Northpeak AND category:Footwear' },
});
```

## Get facet counts

```js
const result = await client.searchSingleIndex({
  indexName: 'products',
  searchParams: { query: '', facets: ['brand'] },
});

console.log(result.facets.brand);
// for example: { Alpenglow: 2, Kanzlei: 2, Northpeak: 2, Snackwell: 2 }
```

## Search facet values

To search within the values of a facet, declare the attribute as `searchable(...)` in `attributesForFaceting`, then call `searchForFacetValues`:

```js
const result = await client.searchForFacetValues({
  indexName: 'products',
  facetName: 'brand',
  searchForFacetValuesRequest: { facetQuery: 'alp' },
});

console.log(result.facetHits.map((hit) => hit.value));
// for example: [ 'Alpenglow' ]
```

## Search several indexes

`POST /1/indexes/*/queries` runs several queries in one request. It is the route the official clients use for multi-query search, and the one InstantSearch sends. One request can carry up to 50 queries.

## Browse all records

`browseObjects` reads every record in an index, page by page:

```js
const records = [];

await client.browseObjects({
  indexName: 'products',
  aggregator: (response) => records.push(...response.hits),
});
```

## Matching behavior

Search behavior is tested against results recorded from Algolia with the same records and queries. The tested behavior:

- **Typo tolerance.** `jaket` finds "Waterproof Hiking Jacket".
- **Prefix matching on the last word.** `bot` finds "Insulated Bottle", and `running sho` finds both running shoes. Earlier words are not prefix-matched: `run sho` finds nothing.
- **All words must match.** `running jacket` finds nothing when no record contains both words.
- **Case-insensitive matching.** `ALPENGLOW` finds records whose brand is "Alpenglow".
- **Exact matches rank first.** `jacket` returns "Waterproof Hiking Jacket" ahead of "Jacked Protein Bar".
- **Empty query.** `query: ''` matches every record and returns 20 hits per page unless you set `hitsPerPage`.
- **Searchable attributes.** After you set `searchableAttributes`, a query matches only those attributes.
- **Custom ranking.** With `customRanking: ['desc(popularity)']`, equally relevant matches are ordered by popularity.

## Limits

A search request body can be up to 1,048,576 bytes. See [Compatibility and limits](/compatibility-and-limits/) for all limits.

*Last verified: 2026-12-02 against Flapjack Cloud (engine v1.0.23).*
