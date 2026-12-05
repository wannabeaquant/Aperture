import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import Crumbs, { crumbSchema } from '@/components/Crumbs';
import { INTEGRATIONS } from '@/lib/resources/integrations';
import { isLive } from '@/lib/resources/release';
import { abs } from '@/lib/site';

const TITLE = 'Integrations: AI Calling and WhatsApp Automation with Zoho, LeadSquared, IndiaMART, Exotel and Shopify';
const DESC = 'How Aperture Studio connects AI voice agents, WhatsApp assistants and automations to the tools Indian businesses use: Zoho CRM, LeadSquared, IndiaMART, Exotel, Shopify and the WhatsApp Business Platform.';
const trail = [{ name: 'Integrations', href: '/integrations' }];
export const metadata: Metadata = { title: TITLE, description: DESC, alternates: { canonical: '/integrations' } };

export default function Integrations() {
  const live = INTEGRATIONS.filter(isLive);
  if (!live.length) notFound();
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'CollectionPage', '@id': `${abs('/integrations')}#webpage`, url: abs('/integrations'), name: TITLE, description: DESC, inLanguage: 'en-IN', hasPart: live.map((i) => ({ '@type': 'WebPage', name: i.h1, url: abs(`/integrations/${i.slug}`) })) },
    crumbSchema(trail),
  ] };
  return (
    <>
      <JsonLd data={ld} />
      <Crumbs items={trail} />
      <header className="doc-hero">
        <h1 className="doc-h1">Integrations</h1>
        <p className="doc-sub">How our AI agents and automations connect to the CRMs, telephony, stores and messaging tools you already use. Each page explains how the connection works, from the vendor’s own documentation, and what we build with it.</p>
      </header>
      <div className="hub">
        {live.map((i) => (
          <section key={i.slug}>
            <h2><Link href={`/integrations/${i.slug}`}>{i.name}</Link></h2>
            <p>{i.answer.split('. ')[0]}.</p>
            <ul>{i.builds.map((b) => <li key={b.t}>{b.t}</li>)}</ul>
          </section>
        ))}
      </div>
    </>
  );
}
