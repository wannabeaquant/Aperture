import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { changedOn, longDate } from '@/lib/page-dates';
import Crumbs, { crumbSchema, type Crumb } from '@/components/Crumbs';
import TalkCard from '@/components/TalkCard';
import ChatButton from '@/components/ChatButton';
import { APERTURE, guideBySlug, canonical } from '@/lib/guides';
import { BOOKING_URL, COMPANY_LINKEDIN, SITE_URL, abs } from '@/lib/site';

export type Faq = { q: string; a: string };
export type RelLink = { label: string; href: string };

/** Internal guide links are written as /guides/<slug>; guides that haven't moved yet still live on their old domain. */
export const resHref = (href: string) => {
  const m = href.match(/^\/guides\/([^/]+)$/);
  const g = m && guideBySlug(m[1]);
  return g ? canonical(g) : href;
};

const A = ({ href, children }: { href: string; children: React.ReactNode }) => {
  const h = resHref(href);
  return h.startsWith('/') ? <Link href={h}>{children}</Link> : <a href={h}>{children}</a>;
};

/** Shared layout for tools, industry and integration pages: answer first, the body, FAQs, a contact block, related links. */
export default function ResourcePage(p: {
  path: string; trail: Crumb[]; h1: string; title: string; description: string; answer: string; checked: string;
  faqs: Faq[]; related: RelLink[]; sources?: RelLink[]; topic: string; app?: boolean; children: React.ReactNode;
}) {
  const url = abs(p.path);
  const updated = changedOn(p.path);
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      p.app
        ? { '@type': 'WebApplication', '@id': `${url}#app`, name: p.h1, description: p.description, url, applicationCategory: 'BusinessApplication', operatingSystem: 'Any', isAccessibleForFree: true, inLanguage: 'en-IN', publisher: { '@id': `${SITE_URL}/#organization` } }
        : { '@type': 'WebPage', '@id': `${url}#webpage`, name: p.title, description: p.description, url, inLanguage: 'en-IN', ...(updated ? { dateModified: updated } : {}), publisher: { '@id': `${SITE_URL}/#organization` } },
      { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: p.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
      crumbSchema(p.trail),
    ],
  };
  return (
    <>
      <JsonLd data={ld} />
      <Crumbs items={p.trail} />
      <header className="doc-hero">
        <h1 className="doc-h1">{p.h1}</h1>
        <p className="doc-sub">{p.answer}</p>
        <div className="doc-meta">
          <img src={APERTURE.author.photo} alt={APERTURE.author.name} width={44} height={44} />
          <p><Link href="/team/atharva-singh"><b>{APERTURE.author.name}</b></Link>, {APERTURE.author.role} · <a href={COMPANY_LINKEDIN} target="_blank" rel="noopener">Aperture Studio on LinkedIn</a><br />{updated ? <>Updated <time dateTime={updated}>{longDate(updated)}</time>.</> : <>Last checked {p.checked}.</>}</p>
        </div>
      </header>
      <div className="doc-grid">
        <article className="doc-main">
          {p.children}

          {p.sources && p.sources.length > 0 && (<>
            <h2>Sources</h2>
            <ul>{p.sources.map((s) => <li key={s.href}><a href={s.href} target="_blank" rel="noopener nofollow">{s.label}</a></li>)}</ul>
          </>)}

          <h2>Frequently asked questions</h2>
          <div className="lp-faq">{p.faqs.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>

          <section className="doc-final">
            <h2>Talk to Aperture Studio</h2>
            <p>Tell us what you want automated or built. A founder replies the same day with how we would do it and a timeline.</p>
            <div className="cta-row"><a className="btn k" href={BOOKING_URL} target="_blank" rel="noreferrer">Book a 30-min call</a><ChatButton className="btn">Describe your project</ChatButton></div>
          </section>

          <h2>Related</h2>
          <ul className="doc-rel">{p.related.map((r) => <li key={r.href}><A href={r.href}>{r.label}</A></li>)}</ul>
        </article>
        <aside className="doc-side"><div><TalkCard topic={p.topic} /></div></aside>
      </div>
    </>
  );
}
