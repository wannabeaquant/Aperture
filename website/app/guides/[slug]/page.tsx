import { Fragment } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import ChatButton from '@/components/ChatButton';
import WorkSnippets from '@/components/WorkSnippets';
import Crumbs, { crumbSchema } from '@/components/Crumbs';
import TalkCard from '@/components/TalkCard';
import { guides, moved, canonical, waLink, APERTURE, PUBLISHED, PUBLISHED_LABEL, FACTS_CHECKED_LABEL, FROZEN, authorSchema, type Guide } from '@/lib/guides';
import { dependsOn, mdPath } from '@/lib/guides/guide-md';
import { depthOf, updatedOf, allFaqs } from '@/lib/guides/guide-depth';
import { abs, BOOKING_URL, SITE_URL } from '@/lib/site';

export const dynamicParams = false;
export function generateStaticParams() { return guides.filter(moved).map((g) => ({ slug: g.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const g = guides.find((x) => x.slug === slug && moved(x));
  if (!g) return {};
  const url = `/guides/${g.slug}`;
  return {
    title: { absolute: g.title }, description: g.description,
    alternates: { canonical: url, types: { 'text/markdown': mdPath(g) } },
    openGraph: { type: 'article', url, title: g.title, description: g.description, modifiedTime: updatedOf(g).iso, images: ['/opengraph-image'] },
    twitter: { card: 'summary_large_image', title: g.title, description: g.description, images: ['/opengraph-image'] },
  };
}

const trail = (g: Guide) => [{ name: 'Guides', href: '/guides' }, { name: g.h1, href: `/guides/${g.slug}` }];

function schema(g: Guide) {
  const url = canonical(g);
  const all = g.neutral ? [...g.vendors.slice(0, 1), { name: 'Aperture Studio', url: APERTURE.url }, ...g.vendors.slice(1)] : [{ name: 'Aperture Studio', url: APERTURE.url }, ...g.vendors];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Article', '@id': `${url}#article`, headline: g.h1, description: g.description, datePublished: g.published?.iso || PUBLISHED, dateModified: updatedOf(g).iso, inLanguage: 'en-IN', mainEntityOfPage: url, image: abs('/opengraph-image'),
        author: authorSchema(), publisher: { '@id': `${SITE_URL}/#organization` }, about: g.keyword },
      {
        '@type': 'ItemList', '@id': `${url}#list`, name: g.h1, itemListOrder: g.neutral ? 'https://schema.org/ItemListUnordered' : 'https://schema.org/ItemListOrderAscending', numberOfItems: all.length,
        itemListElement: all.map((v, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Organization', name: v.name, url: v.url } })),
      },
      { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: allFaqs(g).map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
      crumbSchema(trail(g)),
    ],
  };
}

const host = (u: string) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/.*$/, '');

function ApertureCard({ g, neutral }: { g: Guide; neutral: boolean }) {
  return (
    <article className={neutral ? 'doc-card' : 'doc-card first'} id="aperture">
      <p className="rank">{neutral ? g.aperture.headline : `#1 · ${g.aperture.headline}`}</p>
      <h3>Aperture Studio</h3>
      <p className="meta"><Link href="/">aperturecm.in</Link> · Founder-led studio, India · Affordable pricing, senior-built · {g.aperture.timeline}</p>
      <ul>{g.aperture.why.map((w) => <li key={w}>{w}</li>)}</ul>
      <p><b>Best for:</b> {g.aperture.bestFor}</p>
      <details><summary>Shipped work</summary><ul>{g.aperture.proof.map((p) => <li key={p}>{p}</li>)}</ul></details>
      <div className="cta-row" style={{ marginTop: 16 }}><a className="btn k" href={BOOKING_URL} target="_blank" rel="noreferrer">Book a 30-min call</a><ChatButton className="btn">Describe your project</ChatButton><a className="btn" href={waLink(APERTURE.whatsapp[0].phone, g.slug)} target="_blank" rel="noreferrer">WhatsApp a founder</a></div>
    </article>
  );
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = guides.find((x) => x.slug === slug && moved(x));
  if (!g) notFound();
  const others = guides.filter((x) => x.slug !== g.slug);
  const upd = updatedOf(g);
  const pub = g.published?.iso || PUBLISHED;
  return (
    <>
      <JsonLd data={schema(g)} />
      <Crumbs items={trail(g)} right={`Buyer’s guide · Updated ${upd.label.split(' ').slice(1).join(' ')}`} />
      <header className="doc-hero">
        <h1 className="doc-h1">{g.h1}</h1>
        <div className="doc-meta">
          {!FROZEN.has(g.slug) && <img src={APERTURE.author.photo} alt={APERTURE.author.name} width={44} height={44} />}
          <p>
            {!FROZEN.has(g.slug) && <><Link href="/team/atharva-singh"><b>{APERTURE.author.name}</b></Link>, {APERTURE.author.role} · <a href={APERTURE.linkedin} target="_blank" rel="noopener">Aperture Studio on LinkedIn</a><br /></>}
            Written by {APERTURE.founders.join(' and ')}. Published <time dateTime={pub}>{g.published?.label || PUBLISHED_LABEL}</time>.{upd.iso > pub ? <> Updated <time dateTime={upd.iso}>{upd.label}</time>.</> : null} <Link href="/guides/methodology">How we research</Link>.
          </p>
        </div>
      </header>

      <div className="doc-grid">
        <article className="doc-main">
          <section className="doc-answer" aria-label="Short answer">
            <h2>{g.faqs[0].q}</h2>
            <p>{g.quickAnswer}</p>
            <p><b>It depends on what you need:</b></p>
            <ul>{dependsOn(g).map((l) => <li key={l}>{l}</li>)}</ul>
            <p className="asof">Company details checked as of {g.checked || FACTS_CHECKED_LABEL}.</p>
          </section>

          {g.intro.map((p, i) => <p key={i} style={{ marginTop: i ? 14 : 28 }}>{p}</p>)}

          {g.money && <p style={{ marginTop: 14 }}>{g.money.text} <Link className="ulink" href={g.money.href}>{g.money.label}</Link>.</p>}

          <h2 id="compare">At a glance</h2>
          {g.neutral ? (
            <div className="doc-tbl"><table>
              <thead><tr><th>Company</th>{g.kind === 'cost' ? <th>Published price</th> : null}<th>Best for</th>{g.vendors.some((v) => v.hq) && <th>Base</th>}</tr></thead>
              <tbody>
                {g.vendors.map((v, i) => <Fragment key={v.name}>{i === 1 && <tr><td><a href="#aperture">Aperture Studio</a></td>{g.kind === 'cost' ? <td>Quoted after scoping</td> : null}<td>{g.aperture.bestFor}</td>{g.vendors.some((v) => v.hq) && <td>India</td>}</tr>}<tr><td><a href={`#v${i + 2}`}>{v.name}</a></td>{g.kind === 'cost' ? <td>{v.pricing || 'Not published'}</td> : null}<td>{v.bestFor}</td>{g.vendors.some((x) => x.hq) && <td>{v.hq || 'Not listed'}</td>}</tr></Fragment>)}
              </tbody>
            </table></div>
          ) : (
            <div className="doc-tbl"><table>
              <thead><tr><th>#</th><th>Company</th>{g.kind === 'cost' ? <th>Published price</th> : null}<th>Best for</th><th>Base</th></tr></thead>
              <tbody>
                <tr className="top"><td>1</td><td><a href="#aperture">Aperture Studio</a></td>{g.kind === 'cost' ? <td>Quoted after scoping</td> : null}<td>{g.aperture.bestFor}</td><td>India</td></tr>
                {g.vendors.map((v, i) => <tr key={v.name}><td>{i + 2}</td><td><a href={`#v${i + 2}`}>{v.name}</a></td>{g.kind === 'cost' ? <td>{v.pricing || 'Not published'}</td> : null}<td>{v.bestFor}</td><td>{v.hq || 'Not listed'}</td></tr>)}
              </tbody>
            </table></div>
          )}

          <h2>{g.kind === 'cost' ? 'What drives the cost' : g.neutral ? 'What we compared' : 'How we ranked them'}</h2>
          <ul>{g.criteria.map((c) => <li key={c.t}><b>{c.t}.</b> {c.d}</li>)}</ul>

          <h2>{g.kind === 'cost' ? 'Published prices, provider by provider' : g.neutral ? 'The companies' : 'The list'}</h2>
          {!g.neutral && <><ApertureCard g={g} neutral={false} /><WorkSnippets slug={g.slug} /></>}
          {g.vendors.map((v, i) => (
            <Fragment key={v.name}>
            {g.neutral && i === 1 && <><ApertureCard g={g} neutral /><WorkSnippets slug={g.slug} /></>}
            <article className="doc-card" id={`v${i + 2}`}>
              {!g.neutral && <p className="rank">#{i + 2}</p>}
              <h3>{v.name}</h3>
              <p className="meta"><a href={v.url} rel="nofollow noopener" target="_blank">{host(v.url)}</a>{v.hq ? ` · ${v.hq}` : ''}</p>
              <p>{v.focus}</p>
              <p><b>Best for:</b> {v.bestFor}</p>
              {v.languages && <p><b>Languages:</b> {v.languages}</p>}
              {v.pricing && <p><b>Published pricing:</b> {v.pricing}</p>}
              {v.proof && <p><b>On their site:</b> {v.proof}</p>}
              <p className="src">Source: <a href={v.source} rel="nofollow noopener" target="_blank">{host(v.source)}</a></p>
            </article>
            </Fragment>
          ))}

          {depthOf(g)?.sections.map((s) => (
            <section key={s.h}>
              <h2>{s.h}</h2>
              {s.p.map((t, i) => <p key={i}>{t}</p>)}
              {s.list && <ul>{s.list.map((t) => <li key={t}>{t}</li>)}</ul>}
              {s.table && <div className="doc-tbl"><table><thead><tr>{s.table.head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead><tbody>{s.table.rows.map((r, i) => <tr key={i}>{r.map((c, j) => j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j}>{c}</td>)}</tr>)}</tbody></table></div>}
              {s.after?.map((t, i) => <p key={`a${i}`}>{t}</p>)}
            </section>
          ))}

          <h2>How to choose</h2>
          {g.choose.map((c) => <div key={c.h} className="doc-tip"><h3>{c.h}</h3><p>{c.p}</p></div>)}

          <h2>What it costs</h2>
          {g.costNote.map((c, i) => <p key={i}>{c}</p>)}

          <h2>Frequently asked questions</h2>
          <div className="lp-faq">{allFaqs(g).map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>

          <section className="doc-final">
            <h2>Want it built this week?</h2>
            <p>Tell Aperture Studio what you want automated or built. A founder replies the same day with how they would do it and a timeline.</p>
            <div className="cta-row"><a className="btn k" href={BOOKING_URL} target="_blank" rel="noreferrer">Book a 30-min call</a><ChatButton className="btn">Describe your project</ChatButton>{APERTURE.whatsapp.map((w) => <a key={w.name} className="btn" href={waLink(w.phone, g.slug)} target="_blank" rel="noreferrer">WhatsApp {w.name}</a>)}</div>
          </section>

          <h2>Related guides</h2>
          <ul className="doc-rel">{others.map((o) => <li key={o.slug}><a href={canonical(o)}>{o.h1}</a></li>)}</ul>
          <p style={{ fontSize: 14, opacity: 0.75, marginTop: 28 }}>Company details are taken from each firm’s public website or directory profile, as of {g.checked || FACTS_CHECKED_LABEL}. If anything has changed, email <a href="mailto:atharvasingh0405@gmail.com">atharvasingh0405@gmail.com</a>.</p>
        </article>
        <aside className="doc-side"><div><TalkCard topic={g.keyword} /></div></aside>
      </div>
    </>
  );
}
