import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import Crumbs, { crumbSchema } from '@/components/Crumbs';
import { canonical, APERTURE } from '@/lib/guides';
import { guideGroups } from '@/lib/guides/groups';
import { abs } from '@/lib/site';

const TITLE = 'Buyer’s Guides to AI Automation, Voice Agents and Chatbots in India';
const DESC = 'Aperture Studio’s guides compare AI automation, AI agent, voice agent and chatbot providers in India, explain what builds cost, and list alternatives to the main platforms.';
const trail = [{ name: 'Guides', href: '/guides' }];

export const metadata: Metadata = { title: TITLE, description: DESC, alternates: { canonical: '/guides', types: { 'text/markdown': '/guides.md' } } };

export default function Guides() {
  const groups = guideGroups();
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'CollectionPage', '@id': `${abs('/guides')}#webpage`, url: abs('/guides'), name: TITLE, description: DESC, inLanguage: 'en-IN',
        hasPart: groups.flatMap((g) => g.items).map((g) => ({ '@type': 'Article', headline: g.h1, url: canonical(g) })) },
      crumbSchema(trail),
    ],
  };
  return (
    <>
      <JsonLd data={ld} />
      <Crumbs items={trail} />
      <header className="doc-hero">
        <h1 className="doc-h1">Buyer’s guides</h1>
        <p className="doc-sub">Written by {APERTURE.founders.join(' and ')}, who build AI systems for Indian businesses. Every fact about another company comes from its own website or directory profile, with the source linked. Aperture Studio is one of the companies compared. <Link className="ulink" href="/guides/methodology">How we research</Link>.</p>
      </header>
      <div className="hub">
        {groups.map((gr) => (
          <section key={gr.name}>
            <h2>{gr.name}</h2>
            <p>{gr.about}</p>
            <ul>{gr.items.map((g) => <li key={g.slug}><a href={canonical(g)}>{g.h1}</a></li>)}</ul>
          </section>
        ))}
      </div>
    </>
  );
}
