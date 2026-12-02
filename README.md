# Flapjack docs site

This Astro/Starlight repository owns https://docs.flapjack.foo. **Merging to main deploys.** A documentation PR awaiting operator publication must stay open.

Content lives in `src/content/docs/`. Pages about Flapjack Cloud and pages about the self-hosted engine stay separate. Remove facts that cannot be verified against current source or authorized live reads.

## Writing pages

Write for a developer who has never seen our internals. Lead with what the reader can do, state verified facts plainly, and state each limit once: `compatibility-and-limits.md` is the home for what is not supported yet and for numeric limits. Use customer-facing names only; revision hashes, source paths, test-step names and notes about how a fact was checked belong in `tests/verified-facts.json`, not in a page. Each page ends with one `Last verified` line built from that file.

A code example may call a client method only if `tests/verified-facts.json` lists it as verified against the hosted service. A feature may be described as working only if the hosted migration journey at the recorded production commit exercises it.

`tests/verified-facts.json` records the checked production/source revisions, public values, and the journey evidence behind the documented client methods. `tests/committed-claims.test.mjs` enforces the rules above: the last-verified line, retired claims, internal vocabulary, pinned limits and connection sample, unsupported features, verified client methods, and internal links. The browser suite checks rendered claims, navigation, and all machine-readable artifacts. The nightly job also compares the public production API identity and rendered pricing with this snapshot; a changed production SHA deliberately requires reverification. Nightly does not authenticate to customer accounts or test writes.

## Validation

```sh
npm ci
npm run build
npx playwright test --project=chromium
```

Playwright owns the browser contexts and closes them. Its configured local server is torn down after the run. Per-page `.md`, `/llms.txt`, `/llms-full.txt` and `/sitemap.xml` are generated from the same content collection.

## Publication

The workflow verifies PR builds. Only a push to main runs its Pages deploy job. The nightly and manual drift jobs check the deployed Pages origin without deploying. No automated dependency or content refresh should merge itself.

The Typesense and Meilisearch migration guides have a separate owner. Do not link to them until those pages exist.
