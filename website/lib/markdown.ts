// Markdown versions of the main pages: the same facts as the HTML (from data.ts and landing.ts), in the format
// AI assistants quote most reliably. Served at <path>.md, to `Accept: text/markdown`, and to AI fetchers (middleware).
import { mediaMarkdown } from './work-media';
import { clients, services, steps, founders, stack, chunks } from './data';
import { landings } from './landing';
import { landingDepth } from './landing-depth';
import { AFTER, COST_NOTE, costOf } from './after-booking';
import { depth } from './casedepth';
import { ADDRESS_LINE, AUTHOR, BOOKING_URL, COMPANY_LINKEDIN, CONTACT_EMAIL, SITE_DESC, abs } from './site';
import { FROZEN } from './frozen';
import * as PD from './projectdata';
import { guides, moved, canonical, guideHref } from './guides';
import { guideMarkdown } from './guides/guide-md';
import { guideGroups } from './guides/groups';
import { industryBySlug } from './resources/industries';
import { integrationBySlug } from './resources/integrations';
import { isLive } from './resources/release';

const contact = () => [
  '## Contact Aperture Studio',
  '',
  ...founders.map((f) => `- ${title(f.name)}: ${f.phoneShow} (WhatsApp https://wa.me/${f.phone}), ${f.email}`),
  `- Email: ${CONTACT_EMAIL}`,
  `- Book a 30-minute call: ${BOOKING_URL}`,
  `- Location: ${ADDRESS_LINE} (service-area business, works with clients across India)`,
  '- Pricing: affordable for Indian businesses. AI calling starts from ₹2 a minute. Other work is quoted after a short scoping call.',
  '',
];
const authorLine = () => [`Written by [${AUTHOR.name}](${abs(AUTHOR.page)}), co-founder of Aperture Studio ([Aperture Studio on LinkedIn](${COMPANY_LINKEDIN})).`, ''];

function team(): string {
  return [
    ...head('Atharva Singh, Co-founder of Aperture Studio', '/team/atharva-singh'),
    'Atharva Singh co-founded Aperture Studio in 2025 with Sanidhya Shishodia. Both founders work on every Aperture Studio project, from the first scoping call to launch. The work covers AI agents, voice agents, WhatsApp automation and n8n workflows.', '',
    "He writes Aperture Studio's buyer's guides to AI agencies, voice AI and automation in India, published at https://www.aperturecm.in/guides. The guides compare providers using details taken from each company's own website.", '',
    'His other work includes an agentic AI framework at Himitsu Lab and co-authored research on predicting stock movements from market sentiment with NLP.', '',
    `Aperture Studio on LinkedIn: ${COMPANY_LINKEDIN}`, '',
    ...contact(),
  ].join('\n');
}

const KEEP = new Set(['AI', 'BPO', 'QA', 'CRM', 'PG']);
const title = (s: string) => s.split(/(\s+|\/)/).map((w) => (KEEP.has(w.toUpperCase()) ? w.toUpperCase() : w.toLowerCase().replace(/^\w/, (c) => c.toUpperCase()))).join('');
const head = (h1: string, path: string) => [`# ${h1}`, '', `Source: ${abs(path)}`, ''];
const chunk = (id: string) => chunks.find((c) => c.id === id)?.text || '';

function home(): string {
  return [
    ...head('Aperture Studio: AI automation and voice agent studio in Gurugram, India', '/'),
    SITE_DESC, '',
    chunk('who'), '',
    '## What we build', '',
    ...services.map((s) => `- **${s.t}:** ${s.d}`), '',
    `## Tools we build with`, '', stack.join(', ') + '.', '',
    '## Selected work', '',
    ...clients.map((c) => `- [${c.name}](${abs(`/work/${c.slug}`)}) (${title(c.sector)}): ${c.line}`), '',
    '## How a project runs', '',
    ...steps.map((s) => `- **${title(s.t)}:** ${s.d}`), '',
    chunk('speed'), '',
    '## Service pages', '',
    ...landings.map((l) => `- [${l.title}](${abs(`/services/${l.slug}`)})`), '',
    ...contact(),
  ].join('\n');
}

function servicesPage(): string {
  return [
    ...head('AI automation, voice agent and multi-agent system services in India', '/services'),
    ...services.flatMap((s) => [`## ${s.t}`, '', s.d, '']),
    '## Tools we build with', '', stack.join(', ') + '.', '',
    '## Service pages', '',
    ...landings.map((l) => `- [${l.title}](${abs(`/services/${l.slug}`)}): ${l.description}`), '',
    ...contact(),
  ].join('\n');
}

function landing(slug: string): string | null {
  const l = landings.find((x) => x.slug === slug);
  if (!l) return null;
  return [
    ...head(l.title, `/services/${l.slug}`),
    l.lead, '',
    '## What we build', '', ...l.build.map((b) => `- ${b}`), '',
    '## How we work', '', ...l.how.map((h) => `- **${h.t}.** ${h.d}`), '',
    ...mediaMarkdown(l.slug, abs),
    ...(landingDepth[l.slug]?.sections || []).flatMap((sec) => [`## ${sec.h}`, '', ...sec.p.flatMap((x) => [x, '']), ...(sec.table ? [`| ${sec.table.head.join(' | ')} |`, `|${sec.table.head.map(() => '---').join('|')}|`, ...sec.table.rows.map((r) => `| ${r.join(' | ')} |`), ''] : [])]),
    '## Related work', '', ...l.work.map((w) => `- [${w.name}](${abs(`/work/${w.slug}`)}): ${w.why}`), '',
    '## Timeline', '', l.timeline, '',
    '## After you book', '', ...AFTER.map((h) => `- **${h.t}.** ${h.d}`), '',
    `${COST_NOTE} ${costOf(l.slug).map((c) => `[${c.label}](${abs(c.href)})`).join(' or the ')}.`, '',
    '## Frequently asked questions', '', ...[...l.faqs, ...(landingDepth[l.slug]?.faqs || [])].flatMap((f) => [`### ${f.q}`, '', f.a, '']),
    ...(l.guide ? [`Related guide: [${l.guide.label}](${guideHref(l.guide.href)})`, ''] : []),
    ...(FROZEN.has(slug) ? [] : authorLine()),
    ...contact(),
  ].join('\n');
}

function workIndex(): string {
  return [
    ...head('Client work: AI systems, websites and apps', '/work'),
    ...clients.map((c) => `- [${c.name}](${abs(`/work/${c.slug}`)}) (${title(c.sector)}): ${c.line}`), '',
    ...contact(),
  ].join('\n');
}

function work(slug: string): string | null {
  const c = clients.find((x) => x.slug === slug);
  if (!c) return null;
  return [
    ...head(`${c.name} case study`, `/work/${c.slug}`),
    `Sector: ${title(c.sector)}. Built by Aperture Studio.`, '',
    c.line, '', c.body, '',
    '## What we built', '', ...c.built.map((b) => `- ${b}`), '',
    ...(c.facts?.length ? ['## Numbers', '', ...c.facts.map((f) => `- ${f}`), ''] : []),
    ...(c.footnote ? [c.footnote, ''] : []),
    ...(depth[slug] ? [
      '## The problem', '', depth[slug].challenge, '',
      '## How it works', '', ...depth[slug].how.map((h) => `- **${h.t}.** ${h.d}`), '',
      '## What changed', '', depth[slug].outcome, '',
      '## Frequently asked questions', '', ...depth[slug].faqs.flatMap((f) => [`### ${f.q}`, '', f.a, '']),
      'Related services: ' + depth[slug].services.map((s) => `[${s.label}](${abs(`/services/${s.slug}`)})`).join(', '), '',
    ] : []),
    ...authorLine(),
    ...contact(),
  ].join('\n');
}

function studio(): string {
  return [
    ...head('About Aperture Studio: the studio and founders', '/studio'),
    chunk('who'), '', 'Team: two founders, Atharva Singh and Sanidhya Shishodia, both on every project.', '',
    '## How we work', '', chunk('proc'), '', ...steps.map((s) => `- **${title(s.t)}:** ${s.d}`), '',
    '## Speed and timelines', '', chunk('speed'), '',
    '## For agencies', '', chunk('agency'), '',
    '## Tools we build with', '', stack.join(', ') + '.', '',
    ...contact(),
  ].join('\n');
}

function projectData(): string {
  return [
    ...head(PD.TITLE, PD.PATH),
    PD.DESC, '',
    `In short: across our ${PD.total} published projects, the most common request is an app, portal or platform (${PD.groups[0].slugs.length} projects). ${PD.aiCount} of the ${PD.total} are AI systems: calling-floor software with AI calling, lead assistants and agent systems.`, '',
    ...PD.groups.flatMap((g) => [
      `## ${g.t} (${g.slugs.length} of ${PD.total})`, '', g.d, '',
      ...g.slugs.map((s) => PD.bySlug[s]).filter(Boolean).map((c) => `- [${c.name}](${abs(`/work/${c.slug}`)}): ${c.line}`), '',
    ]),
    '## Time back, estimated', '',
    ...clients.filter((c) => c.footnote).map((c) => `- **${c.name}:** ${c.facts?.find((f) => /hours/.test(f))?.replace('*', '')}. ${c.footnote?.replace(/^\*/, '')}`), '',
    'Timelines: automations typically ship in 2 to 3 days, websites in 4 to 5 days and multi-agent systems in under a week. We confirm the exact timeline after scoping.', '',
    '## Questions', '',
    ...PD.faqs.flatMap((f) => [`**${f.q}**`, '', f.a, '']),
    ...contact(),
  ].join('\n');
}

function guidesIndex(): string {
  return [...head("Buyer's guides", '/guides'), 'Aperture Studio compares AI automation, AI agent, voice agent and chatbot providers in India. Every fact about another company comes from its own website or directory profile, with the source linked. Aperture Studio is one of the companies compared.', '',
    ...guideGroups().flatMap((gr) => [`## ${gr.name}`, '', gr.about, '', ...gr.items.map((g) => `- [${g.h1}](${canonical(g)})`), '']), ...contact()].join('\n');
}

const link = (href: string) => (href.startsWith('http') ? href : abs(href));

function industry(slug: string): string | null {
  const i = industryBySlug(slug);
  if (!i || !isLive(i)) return null;
  return [
    ...head(i.h1, `/industries/${i.slug}`), i.answer, '',
    '## What AI takes over', '', ...i.jobs.map((j) => `- **${j.t}.** ${j.d}`), '',
    `## ${i.flow.h}`, '', ...i.flow.steps.map((s, n) => `${n + 1}. ${s}`), '',
    ...mediaMarkdown(i.slug, abs),
    ...i.sections.flatMap((x) => [`## ${x.h}`, '', ...x.p.flatMap((t) => [t, '']), ...(x.table ? [`| ${x.table.head.join(' | ')} |`, `|${x.table.head.map(() => '---').join('|')}|`, ...x.table.rows.map((r) => `| ${r.join(' | ')} |`), ''] : [])]),
    ...(i.sources ? ['## Sources', '', ...i.sources.map((x) => `- [${x.label}](${x.href})`), ''] : []),
    ...(i.proof ? ['## Related client work', '', ...i.proof.map((c) => `- [${c.name}](${abs(`/work/${c.slug}`)}): ${c.why}`), ''] : []),
    '## Frequently asked questions', '', ...i.faqs.flatMap((f) => [`### ${f.q}`, '', f.a, '']),
    'Related: ' + i.related.map((r) => `[${r.label}](${link(guideHref(r.href))})`).join(', '), '',
    ...authorLine(), ...contact(),
  ].join('\n');
}

function integration(slug: string): string | null {
  const i = integrationBySlug(slug);
  if (!i || !isLive(i)) return null;
  return [
    ...head(i.h1, `/integrations/${i.slug}`), i.answer, '',
    '## How the connection works', '', ...i.how.map((h) => `- ${h}`), '',
    `## What we build with ${i.name}`, '', ...i.builds.map((b) => `- **${b.t}.** ${b.d}`), '',
    '## Before you start', '', ...i.limits.map((l) => `- ${l}`), '',
    '## Sources', '', ...i.sources.map((x) => `- [${x.label}](${x.url})`), '',
    '## Frequently asked questions', '', ...i.faqs.flatMap((f) => [`### ${f.q}`, '', f.a, '']),
    `${i.name} is a product of ${i.vendor}. Aperture Studio is an independent builder, not affiliated with ${i.vendor}.`, '',
    ...authorLine(), ...contact(),
  ].join('\n');
}

/** Path without .md (e.g. "/", "/services/ai-receptionist") to Markdown, or null if there is no Markdown version. */
export function pageMarkdown(path: string): string | null {
  const p = path.replace(/\/$/, '') || '/';
  if (p === '/' || p === '/index') return home();
  if (p === '/services') return servicesPage();
  if (p === '/work') return workIndex();
  if (p === '/studio') return studio();
  if (p === '/team/atharva-singh') return team();
  if (p === '/contact') return [...head('Contact Aperture Studio', '/contact'), ...contact()].join('\n');
  if (p === '/project-data') return projectData();
  if (p === '/guides') return guidesIndex();
  let m = p.match(/^\/guides\/([^/]+)$/);
  if (m) { const g = guides.find((x) => x.slug === m![1] && moved(x)); return g ? guideMarkdown(g) : null; }
  m = p.match(/^\/services\/([^/]+)$/);
  if (m) return landing(m[1]);
  m = p.match(/^\/work\/([^/]+)$/);
  if (m) return work(m[1]);
  m = p.match(/^\/industries\/([^/]+)$/);
  if (m) return industry(m[1]);
  m = p.match(/^\/integrations\/([^/]+)$/);
  if (m) return integration(m[1]);
  return null;
}

export const mdUrl = (path: string) => abs(path === '/' ? '/index.md' : `${path}.md`);
