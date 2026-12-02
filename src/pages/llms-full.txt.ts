import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { byReadingOrder } from '../lib/reading-order';

export const GET: APIRoute = async () => {
 const entries = (await getCollection('docs')).sort(byReadingOrder);
 const pages = entries.map(entry => {
  if (!entry.body?.trim()) throw new Error(`Missing markdown: ${entry.id}`);
  const route = !entry.id || entry.id === 'index' ? '/' : `/${entry.id}/`;
  return `# ${entry.data.title}\n\nSource: https://docs.flapjack.foo${route}\n\n${entry.body}`;
 });
 return new Response(pages.join('\n\n---\n\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
