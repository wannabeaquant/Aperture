import Link from 'next/link';
import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { page } from '@/lib/schema';
import { AUTHOR, COMPANY_LINKEDIN, abs } from '@/lib/site';

const PATH = '/team/atharva-singh';
const DESC = 'Atharva Singh is a co-founder of Aperture Studio, an AI automation studio in Gurugram, and writes its buyer\'s guides to AI agencies, voice AI and automation in India.';

export const metadata: Metadata = { title: 'Atharva Singh, Co-founder of Aperture Studio', description: DESC, alternates: { canonical: PATH }, openGraph: { url: PATH, title: 'Atharva Singh, Co-founder of Aperture Studio', description: DESC, images: [AUTHOR.photo || '/opengraph-image'] } };

const graph = {
  '@context': 'https://schema.org',
  '@graph': [
    page(PATH, 'Atharva Singh, Co-founder of Aperture Studio', DESC, 'ProfilePage', { mainEntity: { '@id': AUTHOR.id } }),
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Studio', item: abs('/studio') }, { '@type': 'ListItem', position: 2, name: 'Atharva Singh', item: abs(PATH) }] },
  ],
};

export default function AtharvaSingh() {
  return (
    <>
      <JsonLd data={graph} />
      <div className="fig mono"><Link href="/studio">STUDIO</Link><span>TEAM</span></div>
      <section className="lp">
        <div className="team-head">
          {AUTHOR.photo && <img src={AUTHOR.photo} alt={AUTHOR.name} width={200} height={200} />}
          <div>
            <h1 className="lp-h2" style={{ maxWidth: 'none' }}>Atharva Singh</h1>
            <p className="mono" style={{ marginTop: 12 }}>Co-founder, Aperture Studio · Gurugram, India</p>
          </div>
        </div>
      </section>
      <section className="lp">
        <p className="lp-time" style={{ marginTop: 0 }}>Atharva Singh co-founded Aperture Studio in 2025 with Sanidhya Shishodia. Both founders work on every Aperture Studio project, from the first scoping call to launch. The work covers AI agents, voice agents, WhatsApp automation and n8n workflows, built with tools such as n8n, Claude, Pipecat, Supabase and FastAPI.</p>
        <p className="lp-time">He writes Aperture Studio&apos;s buyer&apos;s guides to AI agencies, voice AI and automation in India, published in <Link className="ulink" href="/guides">Guides</Link>. The guides compare providers using details taken from each company&apos;s own website.</p>
        <p className="lp-time">His other work includes an agentic AI framework at Himitsu Lab and co-authored research on predicting stock movements from market sentiment with NLP.</p>
        <p className="lp-time">
          <a className="ulink" href={COMPANY_LINKEDIN} target="_blank" rel="noopener">Aperture Studio on LinkedIn</a> ·{' '}
          <a className="ulink" href={`mailto:${AUTHOR.email}`}>{AUTHOR.email}</a> · <Link className="ulink" href="/contact">Contact Aperture Studio</Link>
        </p>
      </section>
    </>
  );
}
