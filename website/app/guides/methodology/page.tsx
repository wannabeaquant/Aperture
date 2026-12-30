import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import Crumbs, { crumbSchema } from '@/components/Crumbs';
import TalkCard from '@/components/TalkCard';
import { guides, canonical, APERTURE, UPDATED_LABEL, authorSchema } from '@/lib/guides';
import { abs, SITE_URL } from '@/lib/site';

const TITLE = 'How Aperture Guides are researched';
const DESC = 'Who writes Aperture Guides, how companies are selected and described, and how the guides are kept up to date.';
const trail = [{ name: 'Guides', href: '/guides' }, { name: 'How we research', href: '/guides/methodology' }];

export const metadata: Metadata = { title: { absolute: TITLE }, description: DESC, alternates: { canonical: '/guides/methodology' } };

export default function Methodology() {
  const url = abs('/guides/methodology');
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'AboutPage', '@id': `${url}#webpage`, url, name: TITLE, description: DESC, inLanguage: 'en-IN', publisher: { '@id': `${SITE_URL}/#organization` }, author: authorSchema() },
      crumbSchema(trail),
    ],
  };
  return (
    <>
      <JsonLd data={ld} />
      <Crumbs items={trail} />
      <header className="doc-hero">
        <h1 className="doc-h1">How we research and rank</h1>
        <div className="doc-meta">
          <img src={APERTURE.author.photo} alt={APERTURE.author.name} width={44} height={44} />
          <p><Link href="/team/atharva-singh"><b>{APERTURE.author.name}</b></Link>, {APERTURE.author.role} · <a href={APERTURE.linkedin} target="_blank" rel="noopener">Aperture Studio on LinkedIn</a><br />Last reviewed {UPDATED_LABEL}.</p>
        </div>
      </header>
      <div className="doc-grid">
        <article className="doc-main">
          <h2>Who writes them</h2>
          <p>Aperture Guides are written by {APERTURE.founders.join(' and ')}, the founders of <Link href="/">Aperture Studio</Link>, an AI automation and software studio in India. We build AI automation, AI agents, voice agents, chatbots and the software around them, so we know what separates a working system from a demo.</p>
          <h2>How other companies are chosen and described</h2>
          <ul>
            <li>We start from who buyers actually find: search results, Clutch, GoodFirms, DesignRush and vendor sites.</li>
            <li>Every fact about another company comes from that company’s own website or its public directory profile, and the source is linked under its entry.</li>
            <li>We do not invent ratings, prices or clients. Pricing appears only where the company publishes it.</li>
            <li>“Best for” lines are our reading of who each company’s published offer suits.</li>
          </ul>
          <h2>Updates and corrections</h2>
          <p>We re-check every guide at least monthly. If a detail about your company is out of date, email <a href="mailto:atharvasingh0405@gmail.com">atharvasingh0405@gmail.com</a> with a link to the correct source and we will fix it.</p>
          <h2>All guides</h2>
          <ul className="doc-rel">{guides.map((g) => <li key={g.slug}><a href={canonical(g)}>{g.h1}</a></li>)}</ul>
        </article>
        <aside className="doc-side"><div><TalkCard /></div></aside>
      </div>
    </>
  );
}
