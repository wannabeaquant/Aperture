import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import Crumbs, { crumbSchema } from '@/components/Crumbs';
import { CITIES, areasOf } from '@/lib/locations';
import { landings } from '@/lib/landing';
import { abs } from '@/lib/site';

const TITLE = 'Locations: AI Automation in Gurugram, Mumbai, Bengaluru, Delhi and Noida';
const DESC = 'Aperture Studio is based in Gurugram and builds AI automation, voice agents, chatbots and software for businesses across India. Pages for each city and business area we cover.';
const trail = [{ name: 'Locations', href: '/locations' }];

export const metadata: Metadata = { title: TITLE, description: DESC, alternates: { canonical: '/locations' } };

export default function Locations() {
  const lead = (slug: string) => landings.find((l) => l.slug === slug)?.description;
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'CollectionPage', '@id': `${abs('/locations')}#webpage`, url: abs('/locations'), name: TITLE, description: DESC, inLanguage: 'en-IN',
        hasPart: CITIES.flatMap((c) => [c.slug, ...areasOf(c).map((a) => a.slug)]).map((s) => ({ '@type': 'WebPage', url: abs(`/services/${s}`) })) },
      crumbSchema(trail),
    ],
  };
  return (
    <>
      <JsonLd data={ld} />
      <Crumbs items={trail} />
      <header className="doc-hero">
        <h1 className="doc-h1">Where we work</h1>
        <p className="doc-sub">Aperture Studio is based in Gurugram and works with businesses across India. Each page below covers one city or business area: the kinds of businesses there, what we build for them and the relevant client work. For work anywhere else in India, see <Link className="ulink" href="/services/ai-automation-agency-india">AI automation agency in India</Link>.</p>
      </header>
      <div className="hub">
        {CITIES.map((c) => (
          <section key={c.slug}>
            <h2><Link href={`/services/${c.slug}`}>{c.name}</Link></h2>
            {lead(c.slug) && <p>{lead(c.slug)}</p>}
            <ul>
              <li><Link href={`/services/${c.slug}`}>{c.label}</Link></li>
              {areasOf(c).map((a) => <li key={a.slug}><Link href={`/services/${a.slug}`}>{a.place}</Link></li>)}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
