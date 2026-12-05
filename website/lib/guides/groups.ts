import { guides, type Guide } from './index';

/** How the guides index groups the guides. The first group whose test matches a guide gets it. */
const GROUPS: { name: string; about: string; test: (g: Guide) => boolean }[] = [
  { name: 'Companies compared', about: 'Providers in India, what each one is best for, and the source for every fact.', test: (g) => g.slug.startsWith('best-') },
  { name: 'What it costs', about: 'Published prices and what drives the cost of a build in India.', test: (g) => g.kind === 'cost' },
  { name: 'Alternatives', about: 'Other options for teams moving off a platform.', test: (g) => g.slug.includes('alternatives') },
  { name: 'Build or buy', about: 'When a custom build makes sense and when a platform is enough.', test: () => true },
];

export function guideGroups() {
  const out = GROUPS.map((gr) => ({ name: gr.name, about: gr.about, items: [] as Guide[] }));
  for (const g of guides) out[GROUPS.findIndex((gr) => gr.test(g))].items.push(g);
  return out.filter((gr) => gr.items.length);
}
