import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
const facts = JSON.parse(await readFile(new URL('./verified-facts.json', import.meta.url)));

async function pages(dir = 'src/content/docs') {
 const result = [];
 for (const entry of await readdir(dir, { withFileTypes: true })) {
  const path = dir + '/' + entry.name;
  if (entry.isDirectory()) result.push(...await pages(path));
  else if (/\.mdx?$/.test(path)) result.push([path, await readFile(path, 'utf8')]);
 }
 return result;
}
test('every published page declares its scope and current verification date', async () => {
 for (const [path, body] of await pages()) {
  assert(body.includes(`Checked: ${facts.checked_on}`), path);
  assert(body.includes(facts.api_sha.slice(0, 7)), path);
  assert(body.includes(`v${facts.engine_version}`), path);
  assert.match(body, /Scope: (Flapjack Cloud|self-hosted engine|documentation navigation)/, path);
 }
});
test('retired hosted claims cannot return in any page', async () => {
 for (const [path, body] of await pages()) {
  for (const claim of ['$5/month', '$5 minimum', 'six regions', 'Single admin key', 'always "flapjack"', 'https://<your-ip>:7700', 'flapjack-search/', 'app.flapjack.foo', 'sub-millisecond']) assert(!body.includes(claim), path + ': ' + claim);
 }
});
test('hosted limits and connection contract match the verified snapshot', async () => {
 const body = await readFile('src/content/docs/compatibility-and-limits.md', 'utf8');
 for (const value of [facts.api_sha.slice(0, 7), `v${facts.engine_version}`, facts.region, facts.public_pricing.records.toLocaleString('en-US'), `${facts.public_pricing.storage_mb} MB`, facts.public_pricing.searches_monthly.toLocaleString('en-US'), '1,048,576', '10,485,760', '100,000 bytes', '11.addApiKey', '11.securedSearch', '11.getObjects', '11.multipleBatch']) assert(body.includes(value), value);
 const migration = await readFile('src/content/docs/migrate-from-algolia.md', 'utf8');
 assert.match(migration, /algoliasearch\(process\.env\.FLAPJACK_APPLICATION_ID/);
 assert(migration.includes(facts.host));
 assert.match(migration, /searchSingleIndex/);
 assert.equal((migration.match(/```js/g) ?? []).length, 1);
});
