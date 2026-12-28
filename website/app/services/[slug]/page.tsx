import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Arr from '@/components/Arr';
import Fit from '@/components/Fit';
import Tape from '@/components/Tape';
import JsonLd from '@/components/JsonLd';
import { changedOn, longDate } from '@/lib/page-dates';
import ChatButton from '@/components/ChatButton';
import Author, { FROZEN } from '@/components/Author';
import WorkSnippets from '@/components/WorkSnippets';
import { mediaFor } from '@/lib/work-media';
import Crumbs, { crumbSchema, type Crumb } from '@/components/Crumbs';
import { CITIES, areasOf, cityOf, isLocation } from '@/lib/locations';
import { guideHref } from '@/lib/guides';
import { landings } from '@/lib/landing';
import { landingDepth } from '@/lib/landing-depth';
import { page } from '@/lib/schema';
import { abs, seoTitle, SITE_URL, BOOKING_URL, AUTHOR } from '@/lib/site';
import { waLink } from '@/lib/contact';
import { founders } from '@/lib/data';

import { PROOF, AFTER, COST_NOTE, costOf } from '@/lib/after-booking';

export const dynamicParams = false;

/** The H1 states the phrase the page targets, set as two balanced poster lines. */
function posterLines(phrase: string): string[] {
  const w = phrase.toUpperCase().split(' ');
  let best = 1, gap = Infinity;
  for (let i = 1; i < w.length; i++) {
    const d = Math.abs(w.slice(0, i).join(' ').length - w.slice(i).join(' ').length);
    if (d < gap) { gap = d; best = i; }
  }
  return [w.slice(0, best).join(' '), w.slice(best).join(' ')];
}
export function generateStaticParams() { return landings.map((l) => ({ slug: l.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = landings.find((x) => x.slug === slug);
  if (!l) return {};
  const url = `/services/${l.slug}`;
  return { title: seoTitle(l.title), description: l.description, alternates: { canonical: url, types: { 'text/markdown': `${url}.md` } }, openGraph: { url, title: l.title, description: l.description, images: ['/opengraph-image'] }, twitter: { card: 'summary_large_image', images: ['/opengraph-image'] } };
}

export default async function LandingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = landings.find((x) => x.slug === slug);
  if (!l) notFound();
  const path = `/services/${l.slug}`;
  const d = landingDepth[l.slug];
  const faqs = [...l.faqs, ...(d?.faqs || [])];
  const city = cityOf(l);
  const wa = waLink(founders[0].phone, `Hi Aperture Studio, I found your page on ${l.title}. I would like to talk about `);
  const cost = costOf(l.slug);
  const updated = changedOn(path);
  const trail: Crumb[] = isLocation(l)
    ? [{ name: 'Locations', href: '/locations' }, ...(city && city.slug !== l.slug ? [{ name: city.name, href: `/services/${city.slug}` }] : []), { name: l.place || city?.name || l.keyword, href: path }]
    : [{ name: 'Services', href: '/services' }, { name: l.title, href: path }];
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      page(path, l.title, l.description, 'WebPage', { ...(FROZEN.has(l.slug) ? {} : { author: { '@id': AUTHOR.id } }), ...(updated ? { dateModified: updated } : {}) }),
      { '@type': 'Service', '@id': `${abs(path)}#service`, name: l.title, serviceType: l.keyword, description: l.description, url: abs(path), provider: { '@id': `${SITE_URL}/#organization` }, areaServed: l.place ? { '@type': 'Place', name: l.place } : { '@type': 'Country', name: 'India' } },
      { '@type': 'FAQPage', '@id': `${abs(path)}#faq`, mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
      crumbSchema(trail),
    ],
  };
  return (
    <>
      <JsonLd data={graph} />
      <Crumbs items={trail} right={l.keyword} />
      <div style={{ padding: 'clamp(28px,5vw,72px) var(--pad) clamp(20px,3vw,40px)' }}>
        <Fit as="h1" now className="mega" max={200} lines={posterLines(l.keyword)} />
        <p className="mono" style={{ marginTop: 18, opacity: 0.7 }}>{l.title}{updated && <> · Updated <time dateTime={updated}>{longDate(updated)}</time></>}</p>
      </div>
      <Tape />

      <section className="case">
        <div>
          <p className="mono" style={{ marginBottom: 20 }}>IN SHORT</p>
          <p className="lead">{l.lead}</p>
          <div className="cta-row" style={{ marginTop: 28 }}>
            <a href={BOOKING_URL} target="_blank" rel="noreferrer" className="btn k">Book a 30-min call</a>
            <a href={wa} target="_blank" rel="noreferrer" className="btn">WhatsApp us</a>
            <ChatButton className="btn">Describe your project</ChatButton>
          </div>
          <ul className="lp-proof">{PROOF.map((t) => (<li key={t}>{t}</li>))}</ul>
        </div>
        <ol className="built">{l.build.map((t, n) => (<li key={t}><span>0{n + 1}</span>{t}</li>))}</ol>
      </section>

      {mediaFor(l.slug).length > 0 && <section className="lp"><WorkSnippets slug={l.slug} /></section>}

      <section className="lp">
        <p className="mono">HOW WE WORK</p>
        <div className="lp-grid">{l.how.map((h, n) => (<div key={h.t}><span className="mono">0{n + 1}</span><h2>{h.t}</h2><p>{h.d}</p></div>))}</div>
      </section>

      {d?.sections.map((sec) => (
        <section className="lp" key={sec.h}>
          <h2 className="lp-h2">{sec.h}</h2>
          {sec.p.map((para) => (<p className="lp-time" key={para.slice(0, 40)} style={{ marginTop: 12 }}>{para}</p>))}
          {sec.table && <div className="doc-tbl" style={{ marginTop: 20 }}><table><thead><tr>{sec.table.head.map((h) => <th key={h}>{h}</th>)}</tr></thead><tbody>{sec.table.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{i === 0 ? <b>{c}</b> : c}</td>)}</tr>)}</tbody></table></div>}
        </section>
      ))}

      <section className="lp">
        <p className="mono">RELEVANT WORK</p>
        <div className="lp-work">{l.work.map((w) => (<Link key={w.slug} href={`/work/${w.slug}`}><b>{w.name} <Arr d="ne" /></b><span>{w.why}</span></Link>))}</div>
        <p className="lp-time"><b>Timeline.</b> {l.timeline}</p>
      </section>

      <section className="lp">
        <p className="mono">AFTER YOU BOOK</p>
        <div className="lp-grid">
          {AFTER.map((h, n) => (<div key={h.t}><span className="mono">0{n + 1}</span><h2>{h.t}</h2><p>{h.d}</p></div>))}
        </div>
        <p className="lp-time" style={{ marginTop: 24 }}>{COST_NOTE} {cost.map((c, n) => (<span key={c.href}>{n > 0 && ' or the '}<Link className="ulink" href={c.href}>{c.label}</Link></span>))}.</p>
      </section>

      <section className="lp">
        <p className="mono">QUESTIONS</p>
        <div className="lp-faq">{faqs.map((f) => (<details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>))}</div>
        {l.guide && <p className="lp-time">Comparing options? Read our guide: <a className="ulink" href={guideHref(l.guide.href)}>{l.guide.label}</a>.</p>}
        <div className="cta-row" style={{ marginTop: 28 }}><a href={BOOKING_URL} target="_blank" rel="noreferrer" className="btn k">Book a 30-min call</a><a href={wa} target="_blank" rel="noreferrer" className="btn">WhatsApp us</a><ChatButton className="btn">Chat with a founder</ChatButton></div>
      </section>
      {l.place && !FROZEN.has(l.slug) && <WhereWeWork slug={l.slug} place={l.place} />}
      {!FROZEN.has(l.slug) && <Author />}
    </>
  );
}

function WhereWeWork({ slug, place }: { slug: string; place: string }) {
  const city = CITIES.find((c) => c.slug !== slug && c.match.test(place));
  const others = CITIES.flatMap(areasOf).filter((o) => o.slug !== slug);
  return (
    <section className="lp">
      <p className="mono">WHERE WE WORK</p>
      {city && <p className="lp-time">For the rest of the city, see <Link className="ulink" href={`/services/${city.slug}`}>{city.label}</Link>.</p>}
      <nav className="svc-pages" aria-label="Cities we work with" style={{ marginTop: 16 }}>
        {CITIES.filter((c) => c.slug !== slug).map((c) => (<Link key={c.slug} href={`/services/${c.slug}`} className="src-chip">{c.label}</Link>))}
      </nav>
      <nav className="svc-pages" aria-label="Areas we work with" style={{ marginTop: 16 }}>
        {others.map((o) => (<Link key={o.slug} href={`/services/${o.slug}`} className="src-chip">{o.place}</Link>))}
      </nav>
    </section>
  );
}
