import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async () => {
 const entries = (await getCollection('docs')).sort((a, b) => a.id.localeCompare(b.id));
 const urls = entries.map(entry => {
  const route = !entry.id || entry.id === 'index' ? '/' : `/${entry.id}/`;
  return `<url><loc>https://docs.flapjack.foo${route}</loc></url>`;
 });
 return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>\n`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
