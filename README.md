# Flapjack docs site

This Astro/Starlight repository owns https://docs.flapjack.foo. **Merging to main deploys.** A documentation PR awaiting operator publication must stay open.

Content lives in `src/content/docs/`. Every page states its checked date and whether it describes Cloud or the self-hosted engine. Remove facts that cannot be verified against current source or authorized live reads.

`tests/verified-facts.json` records the checked production/source revisions and public values. `tests/committed-claims.test.mjs` prevents retired claims and mixed hosted connection instructions. The browser suite checks rendered claims, navigation, and all machine-readable artifacts. The nightly job also compares the public production API identity and rendered pricing with this snapshot; a changed production SHA deliberately requires reverification. Nightly does not authenticate to customer accounts or test writes.

## Validation

```sh
npm ci
npm run build
npx playwright test --project=chromium
```

Playwright owns the browser contexts and closes them. Its configured local server is torn down after the run. Per-page `.md`, `/llms.txt`, `/llms-full.txt` and `/sitemap.xml` are generated from the same content collection.

## Publication

The workflow verifies PR builds. Only a push to main runs its Pages deploy job. The nightly and manual drift jobs check the deployed Pages origin without deploying. No automated dependency or content refresh should merge itself.

The Typesense and Meilisearch migration guides have a separate owner. Keep their reserved links without inventing their content.
