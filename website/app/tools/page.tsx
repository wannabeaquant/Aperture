import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import Crumbs, { crumbSchema } from '@/components/Crumbs';
import { TOOLS } from '@/lib/resources/tools';
import { isLive } from '@/lib/resources/release';
import { abs } from '@/lib/site';

const TITLE = 'Free Tools: AI Calling, WhatsApp and Automation Cost Calculators';
const DESC = 'Free calculators for AI calling cost, AI against human calling cost, WhatsApp Business API charges and automation savings in India, plus a directory of voice AI companies. Built on published prices with sources.';
const trail = [{ name: 'Free tools', href: '/tools' }];

export const metadata: Metadata = { title: TITLE, description: DESC, alternates: { canonical: '/tools' } };

export default function Tools() {
  const live = TOOLS.filter(isLive);
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'CollectionPage', '@id': `${abs('/tools')}#webpage`, url: abs('/tools'), name: TITLE, description: DESC, inLanguage: 'en-IN',
      hasPart: live.map((t) => ({ '@type': t.kind === 'calculator' ? 'WebApplication' : 'WebPage', name: t.h1, url: abs(`/tools/${t.slug}`) })) },
    crumbSchema(trail),
  ] };
  const groups = [['Calculators', live.filter((t) => t.kind === 'calculator')], ['Directories', live.filter((t) => t.kind === 'directory')]] as const;
  return (
    <>
      <JsonLd data={ld} />
      <Crumbs items={trail} />
      <header className="doc-hero">
        <h1 className="doc-h1">Free tools</h1>
        <p className="doc-sub">Calculators and reference lists for planning AI calling, WhatsApp and automation work in India. Outside prices come from each provider’s own pricing page, linked on every tool. Nothing to sign up for.</p>
      </header>
      <div className="hub">
        {groups.filter(([, items]) => items.length).map(([name, items]) => (
          <section key={name}>
            <h2>{name}</h2>
            <ul>{items.map((t) => <li key={t.slug}><Link href={`/tools/${t.slug}`}>{t.h1}</Link><p style={{ marginTop: 4 }}>{t.description}</p></li>)}</ul>
          </section>
        ))}
      </div>
    </>
  );
}
