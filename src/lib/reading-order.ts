// Order for the machine-readable indexes (llms.txt, llms-full.txt): the pages a
// newcomer needs first, then everything else by route so the output stays
// stable across builds. An agent reading top-down gets the product and its
// limits before the per-route reference.
const FIRST = ['', 'index', 'getting-started', 'migrate-from-algolia', 'compatibility-and-limits'];

export function byReadingOrder(a: { id: string }, b: { id: string }) {
	const rank = (id: string) => (FIRST.includes(id) ? FIRST.indexOf(id) : FIRST.length);
	return rank(a.id) - rank(b.id) || a.id.localeCompare(b.id);
}
