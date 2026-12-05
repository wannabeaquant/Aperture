// Shared by app/project-data/page.tsx and its Markdown version (lib/markdown.ts), so both state the same numbers.
// Every number is counted from lib/data.ts (the projects on /work). Hours are the planning-model estimates shown on
// the case pages, labelled as estimates. Do not add numbers by hand.
import { clients } from './data';

export const PATH = '/project-data';
export const TITLE = 'What Businesses Hire an AI Studio to Build: Data From Our Projects';
export const DESC = 'What Aperture Studio has built across its published projects, grouped by type: operating software, lead assistants, agent systems, apps and websites, with timelines and labelled time-saving estimates.';

export const groups: { t: string; d: string; slugs: string[] }[] = [
  { t: 'Apps, portals and SaaS platforms', d: 'Customer apps, admin panels, borrower and student portals, and SaaS dashboards.', slugs: ['pribhum-nest', 'firstqa', 'rsvd-capital', 'luminar-fintech', 'roccs-academy'] },
  { t: 'Websites', d: 'Marketing sites, storefronts with payments, and community sites.', slugs: ['owasp', 'ch-plus-partners', 'vellar'] },
  { t: 'Operating software for calling floors', d: 'Dialer, CRM, QA, incentives and client reporting in one system, with AI calling.', slugs: ['calling-24o7', 'persuaders'] },
  { t: 'AI lead assistants', d: 'Assistants on the website, WhatsApp, Instagram and phone that qualify leads and hand them to the team.', slugs: ['interioarty', 'livedelite-interiors'] },
  { t: 'AI agent and multi-agent systems', d: 'Agent workspaces, orchestration, and agents that run campaigns and qualify replies.', slugs: ['zero-capxai', 'aigtm-channel'] },
];

export const bySlug = Object.fromEntries(clients.map((c) => [c.slug, c]));
export const total = clients.length;
export const aiCount = groups.filter((g) => /AI|calling/i.test(g.t)).reduce((n, g) => n + g.slugs.length, 0);

export const faqs = [
  { q: 'Where does this data come from?', a: `From the ${total} projects published on our work page. Each project is counted once, under the main thing we built.` },
  { q: 'Are the hours saved measured?', a: 'No. They come from a planning model stated on each case page (minutes saved per person per day, working days and team size). They are estimates, not measured results.' },
  { q: 'How long do these projects take?', a: 'Automations typically take 2 to 3 days, websites 4 to 5 days and multi-agent systems under a week. Larger platforms are delivered in stages.' },
  { q: 'Is Aperture Studio affordable?', a: 'Yes. We keep pricing affordable and scope the smallest system that solves the problem. We do not publish a rate card; a founder quotes after a short call.' },
];

