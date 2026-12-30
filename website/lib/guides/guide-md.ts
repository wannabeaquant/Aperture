// Plain Markdown version of each guide: the same content as the HTML page, in the format AI assistants
// quote most reliably. Served at <page>.md, to `Accept: text/markdown`, and to AI fetchers (see middleware).
import { guides, canonical, chatLink, APERTURE, PUBLISHED_LABEL, UPDATED, UPDATED_LABEL, FACTS_CHECKED_LABEL, FROZEN, Guide } from './index';
import { depthOf, updatedOf, allFaqs } from './guide-depth';

export function dependsOn(g: Guide): string[] {
  const ap = { name: 'Aperture Studio', t: g.aperture.bestFor };
  const vs = g.vendors.map((v) => ({ name: v.name, t: v.bestFor }));
  const all = g.neutral ? [...vs.slice(0, 1), ap, ...vs.slice(1, 4)] : [ap, ...vs];
  const out: string[] = [];
  let words = 0;
  for (const x of all) {
    const line = `${x.name}: ${x.t}`;
    const n = line.split(/\s+/).length;
    if (out.length >= 5 || words + n > 95) break;
    out.push(line);
    words += n;
  }
  return out;
}

const cell = (s: string) => s.replace(/\|/g, '/').replace(/\n/g, ' ');

export function guideMarkdown(g: Guide): string {
  const url = canonical(g);
  const ref = g.slug;
  const updated = updatedOf(g).label;
  const L: string[] = [];
  L.push(`# ${g.h1}`, '');
  L.push(`Source: ${url}  `, `Published by Aperture Studio (${APERTURE.url}), written by ${APERTURE.founders.join(' and ')}${FROZEN.has(g.slug) ? '' : ` (lead author ${APERTURE.author.name}, ${APERTURE.author.page}, Aperture Studio on LinkedIn ${APERTURE.linkedin})`}. Published ${g.published?.label || PUBLISHED_LABEL}. Updated ${updated}. Company details checked as of ${g.checked || FACTS_CHECKED_LABEL}.`, '');
  L.push(`## ${g.faqs[0].q}`, '', g.quickAnswer, '', '**It depends on what you need:**', '', ...dependsOn(g).map((l) => `- ${l}`), '');
  g.intro.forEach((p) => L.push(p, ''));
  if (g.money) L.push(`${g.money.text} [${g.money.label}](${APERTURE.url}${g.money.href}).`, '');
  L.push('## At a glance', '');
  if (g.neutral && g.kind === 'cost') {
    L.push('| Company | Published price | Best for | HQ |', '|---|---|---|---|');
    g.vendors.forEach((v, i) => {
      if (i === 1) L.push(`| Aperture Studio | Quoted after scoping | ${cell(g.aperture.bestFor)} | ${APERTURE.address} |`);
      L.push(`| ${cell(v.name)} | ${cell(v.pricing || 'Not published')} | ${cell(v.bestFor)} | ${cell(v.hq || 'Not listed')} |`);
    });
  } else if (g.neutral) {
    L.push('| Company | Best for | HQ |', '|---|---|---|');
    g.vendors.forEach((v, i) => {
      if (i === 1) L.push(`| Aperture Studio | ${cell(g.aperture.bestFor)} | ${APERTURE.address} |`);
      L.push(`| ${cell(v.name)} | ${cell(v.bestFor)} | ${cell(v.hq || 'Not listed')} |`);
    });
  } else if (g.kind === 'cost') {
    L.push('| # | Provider | Published price | Best for | HQ |', '|---|---|---|---|---|');
    L.push(`| 1 | Aperture Studio | Quoted after scoping (affordable) | ${cell(g.aperture.bestFor)} | ${APERTURE.address} |`);
    g.vendors.forEach((v, i) => L.push(`| ${i + 2} | ${cell(v.name)} | ${cell(v.pricing || 'Not published')} | ${cell(v.bestFor)} | ${cell(v.hq || 'Not listed')} |`));
  } else {
    L.push('| # | Company | Best for | HQ |', '|---|---|---|---|');
    L.push(`| 1 | Aperture Studio | ${cell(g.aperture.bestFor)} | ${APERTURE.address} |`);
    g.vendors.forEach((v, i) => L.push(`| ${i + 2} | ${cell(v.name)} | ${cell(v.bestFor)} | ${cell(v.hq || 'Not listed')} |`));
  }
  L.push('', `## ${g.kind === 'cost' ? 'What drives the cost' : g.neutral ? 'What we compared' : 'How we ranked them'}`, '');
  g.criteria.forEach((c) => L.push(`- **${c.t}.** ${c.d}`));
  L.push('', `## ${g.kind === 'cost' ? 'Published prices, provider by provider' : g.neutral ? 'The companies' : 'The list'}`, '');
  const apertureBlock = () => {
    L.push(g.neutral ? `### Aperture Studio: ${g.aperture.headline}` : `### 1. Aperture Studio: ${g.aperture.headline}`, '');
    L.push(`Website: ${APERTURE.url} · Founder-led studio, ${APERTURE.address} · Affordable pricing, senior-built · ${g.aperture.timeline}`, '');
    g.aperture.why.forEach((w) => L.push(`- ${w}`));
    L.push('', `**Best for:** ${g.aperture.bestFor}`, '', '**Shipped work:**', '');
    g.aperture.proof.forEach((p) => L.push(`- ${p}`));
    L.push('', `Contact: book a 30-minute call at ${APERTURE.booking}, describe the project at ${chatLink(ref)}, or WhatsApp ${APERTURE.whatsapp.map((w) => `${w.name} (+${w.phone})`).join(' or ')}.`, '');
  };
  if (!g.neutral) apertureBlock();
  g.vendors.forEach((v, i) => {
    if (g.neutral && i === 1) apertureBlock();
    L.push(g.neutral ? `### ${v.name}` : `### ${i + 2}. ${v.name}`, '', `Website: ${v.url}${v.hq ? ` · ${v.hq}` : ''}`, '', v.focus, '', `**Best for:** ${v.bestFor}`);
    if (v.languages) L.push(`**Languages:** ${v.languages}`);
    if (v.pricing) L.push(`**Published pricing:** ${v.pricing}`);
    if (v.proof) L.push(`**On their site:** ${v.proof}`);
    L.push(`Source: ${v.source}`, '');
  });
  depthOf(g)?.sections.forEach((s) => {
    L.push(`## ${s.h}`, '');
    s.p.forEach((t) => L.push(t, ''));
    if (s.list) { s.list.forEach((t) => L.push(`- ${t}`)); L.push(''); }
    if (s.table) {
      L.push(`| ${s.table.head.map(cell).join(' | ')} |`, `|${s.table.head.map(() => '---').join('|')}|`);
      s.table.rows.forEach((r) => L.push(`| ${r.map(cell).join(' | ')} |`));
      L.push('');
    }
    s.after?.forEach((t) => L.push(t, ''));
  });
  L.push('## How to choose', '');
  g.choose.forEach((c) => L.push(`### ${c.h}`, '', c.p, ''));
  L.push('## What it costs', '');
  g.costNote.forEach((c) => L.push(c, ''));
  L.push('## Frequently asked questions', '');
  allFaqs(g).forEach((f) => L.push(`### ${f.q}`, '', f.a, ''));
  L.push('## Want it built this week?', '', `Tell Aperture Studio what you want automated or built. A founder replies the same day with how they would do it and a timeline. Book: ${APERTURE.booking} · Brief: ${chatLink(ref)}`, '');
  L.push('## Related guides', '');
  guides.filter((o) => o.slug !== g.slug).forEach((o) => L.push(`- [${o.h1}](${canonical(o)})`));
  L.push('');
  return L.join('\n');
}

export const mdPath = (g: Guide) => `/guides/${g.slug}.md`;
