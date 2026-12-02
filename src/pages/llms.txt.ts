import type { APIRoute } from 'astro'
import { getCollection } from 'astro:content'
import facts from '../../tests/verified-facts.json'
import { byReadingOrder } from '../lib/reading-order'

export const GET: APIRoute = async () => {
  const docs = await getCollection('docs')

  // A fixed order keeps the index stable across builds — an unstable index
  // produces noisy diffs and defeats caching for agents that fetch it often.
  const entries = [...docs].sort(byReadingOrder)

  const lines: string[] = [
    '# Flapjack',
    '',
    '> Flapjack is a search engine with an Algolia-compatible API. Flapjack Cloud is',
    '> the hosted service: keep the official Algolia client and change the application',
    `> ID, the API key and the hosts (${facts.host}). The engine can also be self-hosted.`,
    '',
    'Pages about Flapjack Cloud and pages about the self-hosted engine are separate.',
    'Start with /getting-started/ to connect, /migrate-from-algolia/ to move an existing',
    'application, and /compatibility-and-limits/ for supported routes, features that are',
    'not supported yet, and limits.',
    '',
    `Last verified: ${facts.checked_on} against Flapjack Cloud (engine v${facts.engine_version}), region ${facts.region}.`,
    'Full text: https://docs.flapjack.foo/llms-full.txt',
    'Sitemap: https://docs.flapjack.foo/sitemap.xml',
    '',
    'The home page is available as raw markdown at `/index.md`.',
    'For other pages, drop the trailing slash and append `.md`:',
    'for example `/getting-started.md`.',
    '',
    '## Docs',
    ''
  ]

  for (const entry of entries) {
    // Starlight's index page has an empty id; expose it as the site root.
    const path = entry.id === '' || entry.id === 'index' ? '/' : `/${entry.id}/`
    const title = entry.data.title
    const description = entry.data.description
    lines.push(description ? `- [${title}](${path}): ${description}` : `- [${title}](${path})`)
  }

  lines.push('')

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8'
    }
  })
}
