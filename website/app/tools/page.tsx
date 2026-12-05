import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import Crumbs, { crumbSchema } from '@/components/Crumbs';
import { TOOLS } from '@/lib/resources/tools';
import { isLive } from '@/lib/resources/release';
import { abs } from '@/lib/site';
import Cards from '@/components/Cards';

const TITLE = 'Free Tools: AI Calling, WhatsApp and Automation Cost Calculators';
const DESC = 'Free calculators for AI calling, WhatsApp charges, COD returns, missed calls, call quality review and automation savings in India, plus company directories with sources.';
const trail = [{ name: 'Free tools', href: '/tools' }];

export const metadata: Metadata = { title: TITLE, description: DESC, alternates: { canonical: '/tools' } };

export default function Tools() {
  const live = TOOLS.filter(isLive);
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'CollectionPage', '@id': `${abs('/tools')}#webpage`, url: abs('/tools'), name: TITLE, description: DESC, inLanguage: 'en-IN',
      hasPart: live.map((t) => ({ '@type': t.kind === 'calculator' ? 'WebApplication' : 'WebPage', name: t.h1, url: abs(`/tools/${t.slug}`) })) },
    crumbSchema(trail),
  ] };
  return (
    <>
      <JsonLd data={ld} />
      <Crumbs items={trail} />
      <header className="doc-hero">
        <h1 className="doc-h1">Free tools</h1>
        <p className="doc-sub">Calculators and reference lists for planning calling, WhatsApp and automation work in India. Where a tool uses an outside price, it comes from that provider’s own pricing page, linked on the tool. Nothing to sign up for.</p>
      </header>
      <Cards items={live.map((t) => ({ href: `/tools/${t.slug}`, label: t.kind === 'calculator' ? 'Calculator' : 'Directory', title: t.h1, blurb: t.blurb, go: t.kind === 'calculator' ? 'Open calculator' : 'Open directory', wide: t.kind === 'directory' }))} cols={4} />
    </>
  );
}
