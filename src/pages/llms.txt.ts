import type { APIRoute } from 'astro'
import { getCollection } from 'astro:content'

export const GET: APIRoute = async () => {
  const docs = await getCollection('docs')

  // Sort by route so the index is stable across builds — an unstable index
  // produces noisy diffs and defeats caching for agents that fetch it often.
  const entries = [...docs].sort((a, b) => a.id.localeCompare(b.id))

  const lines: string[] = [
    '# Flapjack',
    '',
    'Open-source search engine with an Algolia-compatible API, plus Flapjack Cloud,',
    'the hosted service. Hosted and self-hosted instructions are labeled separately.',
    '',
    'Verified 2026-12-02: hosted API 944db40, engine v1.0.23, region us-east-1.',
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
