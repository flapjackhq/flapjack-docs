import { runInNewContext } from 'node:vm';
import { algoliasearch } from 'algoliasearch';
import algoliasearchV4 from 'algoliasearch-v4';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';

const facts = JSON.parse(await readFile(new URL('./verified-facts.json', import.meta.url)));
const DOCS = 'src/content/docs';

// The one verification line each page ends with. Hosted pages name the hosted
// service; the self-hosting page names the engine release it was checked against.
const VERIFIED_CLOUD = `*Last verified: ${facts.checked_on} against Flapjack Cloud (engine v${facts.engine_version}).*`;
const VERIFIED_ENGINE = `*Last verified: ${facts.checked_on} against Flapjack engine v${facts.engine_version}.*`;
const SELF_HOSTED_PAGES = [`${DOCS}/guides/self-hosting.md`];
// Client connection pages hold only facts rechecked on their own later date, so
// they carry that date and engine version instead of the page-wide snapshot.
const connections = facts.client_connections;
const VERIFIED_CONNECTIONS = `*Last verified: ${connections.checked_on} against Flapjack Cloud (engine v${connections.engine_version}).*`;
const CONNECTION_PAGES = connections.pages.map((page) => `${DOCS}/${page}.md`);

async function pages(dir = DOCS) {
 const result = [];
 for (const entry of await readdir(dir, { withFileTypes: true })) {
  const path = dir + '/' + entry.name;
  if (entry.isDirectory()) result.push(...await pages(path));
  else if (/\.mdx?$/.test(path)) result.push([path, await readFile(path, 'utf8')]);
 }
 return result;
}

// Markdown body without frontmatter or fenced code, for prose-only checks.
const prose = (body) => body.replace(/^---\n[\s\S]*?\n---\n/, '').replace(/```[\s\S]*?```/g, '');

test('every page ends with exactly one current last-verified line', async () => {
 for (const [path, body] of await pages()) {
  const expected = SELF_HOSTED_PAGES.includes(path) ? VERIFIED_ENGINE : CONNECTION_PAGES.includes(path) ? VERIFIED_CONNECTIONS : VERIFIED_CLOUD;
  assert.equal(body.trimEnd().split('\n').at(-1), expected, path);
  assert.equal(body.split('Last verified:').length - 1, 1, path + ': one verification line only');
 }
});

test('every client connection page exists and lists all three hosts', async () => {
 for (const path of CONNECTION_PAGES) {
  const body = await readFile(path, 'utf8');
  for (const host of connections.hosts) assert(body.includes(host), `${path}: ${host}`);
 }
});

test('retired hosted claims cannot return in any page', async () => {
 for (const [path, body] of await pages()) {
  for (const claim of ['$5/month', '$5 minimum', 'six regions', 'Single admin key', 'always "flapjack"', 'https://<your-ip>:7700', 'flapjack-search/', 'app.flapjack.foo', 'sub-millisecond', 'migrate-from-typesense', 'migrate-from-meilisearch']) assert(!body.includes(claim), path + ': ' + claim);
  // The engine is source-available under the Elastic License 2.0.
  assert.doesNotMatch(body, /open[- ]source/i, path);
 }
});

test('pages are written for customers: no audit narration, internal vocabulary or revision hashes', async () => {
 const internal = [
  /\bChecked:/, /\bScope:/, /\bcell\b/i, /\bclassifier\b/i, /\blanes?\b/i, /\bmigrant\b/i,
  /control[- ]plane/i, /front[- ]door/i, /expected-fail/, /\b11\.[a-z]+[A-Z]/, /fjcloud/i,
  /origin\/main/, /managed[-_ ]recovery/i, /source-checked/i, /documentation (check|task|update)/i,
 ];
 const hashes = [facts.api_sha, facts.source_main, facts.engine_source_main, facts.docs_base].map((sha) => sha.slice(0, 7));
 for (const [path, body] of await pages()) {
  for (const pattern of internal) assert.doesNotMatch(body, pattern, path);
  for (const sha of hashes) assert(!body.includes(sha), path + ': ' + sha);
 }
});

test('hosted limits and connection contract match the verified snapshot', async () => {
 const body = await readFile(`${DOCS}/compatibility-and-limits.md`, 'utf8');
 const pricing = facts.public_pricing;
 for (const value of [
  `v${facts.engine_version}`, facts.region, facts.host,
  `| Indexes per account | ${pricing.indexes} |`,
  `| Records | ${pricing.records.toLocaleString('en-US')} |`,
  `| Hot storage | ${pricing.storage_mb} MB |`,
  `| Searches | ${pricing.searches_monthly.toLocaleString('en-US')} per month |`,
  `$${pricing.storage_rate_per_mb_month}/MB-month`,
  `$${pricing.paid_minimum_cents / 100}/month minimum`,
  'Paid plans are coming soon and cannot be activated yet',
  '1,048,576', '10,485,760', '100,000 bytes',
 ]) assert(body.includes(value), value);
 const migration = await readFile(`${DOCS}/migrate-from-algolia.md`, 'utf8');
 assert.match(migration, /algoliasearch\(process\.env\.FLAPJACK_APPLICATION_ID/);
 assert(migration.includes(facts.host));
 assert.match(migration, /searchSingleIndex/);
 assert.equal((migration.match(/```js/g) ?? []).length, 1);
 assert(migration.includes(facts.official_client.replace('algoliasearch ', '`algoliasearch` ')));
 assert(migration.includes(`${facts.executed_sample.records}-record`));
});

test('every unsupported operation and tested method is named on the compatibility page', async () => {
 const body = await readFile(`${DOCS}/compatibility-and-limits.md`, 'utf8');
 const section = body.split('## Not supported yet')[1].split('\n## ')[0];
 for (const [step, phrase] of Object.entries(facts.hosted_journey.not_supported)) assert(section.includes(phrase), `${step}: ${phrase}`);
 for (const feature of ['Analytics', 'Insights events', 'A/B testing', 'personalization', 'recommendations', 'Dictionaries', 'nearest-region routing']) assert(section.includes(feature), feature);
 for (const error of Object.values(facts.hosted_journey.errors)) {
  const [status, ...message] = error.split(' ');
  assert(body.includes('`' + status + '`') && body.includes('`' + message.join(' ') + '`'), error);
 }
 const tested = body.split('## Tested client methods')[1].split('\n## ')[0];
 for (const method of Object.keys(facts.hosted_journey.tested_client_methods)) assert(tested.includes('`' + method + '`'), method);
});

test('examples call only client methods that are verified against the hosted service', async () => {
 const allowed = new Set([
  ...Object.keys(facts.hosted_journey.tested_client_methods),
  ...Object.keys(facts.hosted_journey.other_documented_client_methods),
 ]);
 for (const [path, body] of await pages()) {
  for (const block of body.match(/```js[\s\S]*?```/g) ?? []) {
   for (const [, method] of block.matchAll(/\b(?:client|flapjack|algolia|searchClient)\.(\w+)\(/g)) assert(allowed.has(method), `${path}: ${method} is not a verified method`);
  }
 }
});

test('internal links resolve to a page and a heading that exist', async () => {
 const all = await pages();
 const slug = (heading) => heading.toLowerCase().replace(/[^a-z0-9 _-]/g, '').trim().replace(/ /g, '-');
 const anchors = new Map(all.map(([path, body]) => {
  const route = '/' + path.slice(DOCS.length + 1).replace(/\.mdx?$/, '').replace(/(^|\/)index$/, '');
  return [route === '/' ? '/' : route + '/', new Set([...prose(body).matchAll(/^#{2,6} (.+)$/gm)].map(([, heading]) => slug(heading)))];
 }));
 for (const [path, body] of all) {
  for (const [, target, anchor] of body.matchAll(/(?:\]\(|(?:href|link)[=:] ?"?)(\/[a-z0-9/-]*)(?:#([a-z0-9-]+))?/g)) {
   assert(anchors.has(target), `${path}: ${target} is not a page`);
   if (anchor) assert(anchors.get(target).has(anchor), `${path}: ${target}#${anchor} is not a heading`);
  }
 }
});

test('paid HA is described as automatic new-index pairing, separately from host retries', async () => {
 const expected = 'New indexes on paid plans automatically get an HA pair, with a writer in one region and a follower in the other.';
 assert.equal(facts.paid_ha?.scope, 'new_indexes_on_paid_plans');
 assert.deepEqual(facts.paid_ha.regions, ['us-east-1', 'eu-west-1']);
 assert.equal(facts.paid_ha.engine_version, '1.0.26');
 for (const page of ['getting-started.md', 'guides/flapjack-cloud.md', 'compatibility-and-limits.md']) {
  const body = await readFile(`${DOCS}/${page}`, 'utf8');
  assert(body.includes(expected), `${page}: missing scoped paid HA claim`);
  assert(!body.includes('High availability and nearest-region routing are not available.'), page);
  assert(!/runs (?:in one region|only in)/i.test(body), `${page}: stale single-region claim`);
 }
 const compatibility = await readFile(`${DOCS}/compatibility-and-limits.md`, 'utf8');
 assert(!compatibility.split('## Not supported yet')[1].split('\n## ')[0].includes('High availability'));
 assert(compatibility.includes(`Paid HA checked ${facts.paid_ha.checked_on} against engine v${facts.paid_ha.engine_version}`));
});

test('the indexing client configures the same three ordered production hosts as client guides', async () => {
 const body = await readFile('src/content/docs/api/indexing.md', 'utf8');
 const examples = [...body.matchAll(/```(?:js|javascript)\n([\s\S]*?)```/g)].map(match => match[1]);
 const clients = examples.filter(source => /hosts:/.test(source));
 assert.equal(clients.length, 1);
 assert.deepEqual([...clients[0].matchAll(/url: '([^']+)'/g)].map(match => match[1]), [
  'search.flapjack.foo', 'search-2.flapjack.foo', 'search-3.flapjack.foo'
 ]);
});

// Execute host selection in the pinned official clients, without network access.
for (const [path, body] of await pages()) {
 let example = 0;
 for (const [, source] of body.matchAll(
  /```(?:js|javascript)\n([\s\S]*?)```/g,
 )) {
  const literal = source.match(/hosts:\s*(\[[\s\S]*?\])/u)?.[1];
  if (!/\bhosts\s*:/u.test(source)) continue;
  test(`${path} example ${++example}: SDK selects one write host and three read hosts`, async () => {
   assert(literal, 'host options must be parsed rather than silently skipped');
   const hosts = JSON.parse(
    JSON.stringify(runInNewContext(`(${literal})`, {}, { timeout: 1000 })),
   );
   for (const read of [false, true]) {
    const attempted = [];
    const requester = {
     send: async (request) => {
      attempted.push(new URL(request.url).hostname);
      return {
       status: 503,
       content: '{"message":"controlled unavailable","status":503}',
       headers: {},
       isTimedOut: false,
      };
     },
    };
    const v4 = typeof hosts[0].accept === 'number';
    const client = (v4 ? algoliasearchV4 : algoliasearch)(
     'test-app',
     'test-key-not-a-secret',
     { hosts, requester },
    );
    await assert.rejects(() =>
     v4
      ? read
        ? client.initIndex('products').search('lamp')
        : client
           .initIndex('products')
           .partialUpdateObject({
            objectID: 'counter',
            count: { _operation: 'Increment', value: 1 },
           })
      : read
        ? client.searchSingleIndex({
           indexName: 'products',
           searchParams: { query: 'lamp' },
          })
        : client.partialUpdateObject({
           indexName: 'products',
           objectID: 'counter',
           attributesToUpdate: { count: { _operation: 'Increment', value: 1 } },
          }),
    );
    assert.deepEqual(
     attempted,
     read ? connections.hosts : [connections.hosts[0]],
     read ? 'read candidates' : 'write candidates',
    );
   }
  });
 }
}

for (const [page, pattern, readOnly] of [
 [
  'python',
  /Host\("([^"\n]+)"(?:,\s*accept=(CallType\.\w+))?\)/g,
  'CallType.READ',
 ],
 [
  'ruby',
  /StatefulHost\.new\('([^'\n]+)'(?:,\s*accept:\s*(CallType::\w+))?\)/g,
  'CallType::READ',
 ],
 [
  'go',
  /NewStatefulHost\("https",\s*"([^"\n]+)",\s*(call\.\w+)\)/g,
  'call.IsRead',
 ],
]) {
 test(`${page}: declared host capabilities allow one writer`, async () => {
  const source = await readFile(`${DOCS}/clients/${page}.md`, 'utf8');
  const hosts = [...source.matchAll(pattern)];
  const readWrite = page === 'go' ? 'call.IsReadWrite' : undefined;
  assert.deepEqual(
   hosts.map((row) => row[1]),
   connections.hosts,
  );
  assert.deepEqual(
   hosts
    .filter((row) => row[2] === readOnly || row[2] === readWrite)
    .map((row) => row[1]),
   connections.hosts,
  );
  assert.deepEqual(
   hosts.filter((row) => row[2] === readWrite).map((row) => row[1]),
   [connections.hosts[0]],
  );
 });
}

test('php: official host collection has separate read and write candidates', async () => {
 const source = await readFile(`${DOCS}/clients/php.md`, 'utf8');
 const arrays = source.match(
  /ClusterHosts::create\(\s*(\[[^\]]+\]),\s*(\[[^\]]+\])\s*\)/,
 );
 assert(arrays, 'separate official read/write host collection');
 assert.deepEqual(Array.from(runInNewContext(arrays[1])), connections.hosts);
 assert.deepEqual(Array.from(runInNewContext(arrays[2])), [
  connections.hosts[0],
 ]);
});
