import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import Crumbs, { crumbSchema } from '@/components/Crumbs';
import { INDUSTRIES } from '@/lib/resources/industries';
import { isLive } from '@/lib/resources/release';
import { abs } from '@/lib/site';

const TITLE = 'AI Calling and Automation by Industry: Real Estate, Education, Lending, D2C and More';
const DESC = 'How Aperture Studio builds AI voice agents, WhatsApp assistants and automation for real estate, education, lending, e-commerce, interior design, clinics and call centres in India.';
const trail = [{ name: 'Industries', href: '/industries' }];
export const metadata: Metadata = { title: TITLE, description: DESC, alternates: { canonical: '/industries' } };

export default function Industries() {
  const live = INDUSTRIES.filter(isLive);
  if (!live.length) notFound();
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'CollectionPage', '@id': `${abs('/industries')}#webpage`, url: abs('/industries'), name: TITLE, description: DESC, inLanguage: 'en-IN', hasPart: live.map((i) => ({ '@type': 'WebPage', name: i.h1, url: abs(`/industries/${i.slug}`) })) },
    crumbSchema(trail),
  ] };
  return (
    <>
      <JsonLd data={ld} />
      <Crumbs items={trail} />
      <header className="doc-hero">
        <h1 className="doc-h1">Industries</h1>
        <p className="doc-sub">What AI calling, WhatsApp assistants and automation take over in each kind of business, with an example flow and the related client work. For call centres and BPOs, see <Link className="ulink" href="/services/ai-calling-crm-for-bpo">AI calling and CRM for BPOs</Link>.</p>
      </header>
      <div className="hub">
        {live.map((i) => (
          <section key={i.slug}>
            <h2><Link href={`/industries/${i.slug}`}>{i.name}</Link></h2>
            <p>{i.answer.split('. ')[0]}.</p>
            <ul>{i.jobs.slice(0, 4).map((j) => <li key={j.t}>{j.t}</li>)}</ul>
          </section>
        ))}
      </div>
    </>
  );
}
