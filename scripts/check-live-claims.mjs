import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const facts = JSON.parse(await readFile(new URL('../tests/verified-facts.json', import.meta.url)));
async function read(url) {
 const response = await fetch(url, { headers: { 'Cache-Control': 'no-cache', 'User-Agent': 'FlapjackDocsClaims/1.0' }, signal: AbortSignal.timeout(20000) });
 assert.equal(response.status, 200, url);
 return response.text();
}
const api = JSON.parse(await read('https://api.flapjack.foo/version'));
assert.equal(api.dev_sha, facts.api_sha, 'Production moved: reverify and update the committed docs snapshot');
assert.equal(api.mirror_sha, facts.api_sha);
const html = await read('https://cloud.flapjack.foo/pricing');
const text = html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');
for (const claim of ['3 indices', '100,000 records', '250 MB', '50,000 searches', '$0.05', '$15/month']) assert(text.includes(claim), 'Live pricing drift: ' + claim);
console.log('PASS current public API identity and rendered pricing match committed facts; no authenticated requests');
