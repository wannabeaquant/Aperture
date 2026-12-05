import Link from 'next/link';
import type { Metadata } from 'next';
import Arr from '@/components/Arr';
import Fit from '@/components/Fit';
import Tape from '@/components/Tape';
import JsonLd from '@/components/JsonLd';
import ChatButton from '@/components/ChatButton';
import { clients } from '@/lib/data';
import { page } from '@/lib/schema';
import { abs, BOOKING_URL } from '@/lib/site';

// Every number on this page is counted from lib/data.ts (the projects on /work). Hours are the
// planning-model estimates shown on the case pages, labelled as estimates. Do not add numbers by hand.

import { PATH, TITLE, DESC, groups, bySlug, total, aiCount, faqs } from '@/lib/projectdata';

export const metadata: Metadata = { title: TITLE, description: DESC, alternates: { canonical: PATH }, openGraph: { url: PATH, title: TITLE, description: DESC, images: ['/opengraph-image'] }, twitter: { card: 'summary_large_image', images: ['/opengraph-image'] } };

export default function ProjectData() {
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      page(PATH, TITLE, DESC),
      { '@type': 'Dataset', '@id': `${abs(PATH)}#dataset`, name: 'Aperture Studio projects by type', description: DESC, url: abs(PATH), creator: { '@type': 'Organization', '@id': `${abs('/')}/#organization`, name: 'Aperture Studio', url: abs('/') }, publisher: { '@type': 'Organization', name: 'Aperture Studio', url: abs('/') }, isAccessibleForFree: true, spatialCoverage: { '@type': 'Place', name: 'India' }, inLanguage: 'en-IN', keywords: ['AI automation', 'AI agents', 'voice agents', 'software projects', 'India'], variableMeasured: 'Projects by type of system built' },
      { '@type': 'FAQPage', '@id': `${abs(PATH)}#faq`, mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  };
  return (
    <>
      <JsonLd data={graph} />
      <div className="fig mono"><Link href="/work"><Arr d="l" /> ALL WORK</Link><span>{total} PUBLISHED PROJECTS</span></div>
      <div style={{ padding: 'clamp(28px,5vw,72px) var(--pad) clamp(20px,3vw,40px)' }}>
        <Fit as="h1" now className="mega" max={200} lines={['"WHAT GETS', 'BUILT"']} />
        <p className="mono" style={{ marginTop: 18, opacity: 0.7 }}>{TITLE}</p>
      </div>
      <Tape />

      <section className="case">
        <div>
          <p className="mono" style={{ marginBottom: 20 }}>IN SHORT</p>
          <p className="lead">Across our {total} published projects, the most common request is an app, portal or platform ({groups[0].slugs.length} projects). {aiCount} of the {total} are AI systems: calling-floor software with AI calling, lead assistants and agent systems.</p>
          <div className="cta-row" style={{ marginTop: 28 }}>
            <a href={BOOKING_URL} target="_blank" rel="noreferrer" className="btn k">Book a 30-min call</a>
            <ChatButton className="btn">Describe your project</ChatButton>
          </div>
        </div>
        <ol className="built">{groups.map((g) => (<li key={g.t}><span>{String(g.slugs.length).padStart(2, '0')}</span>{g.t}</li>))}</ol>
      </section>

      {groups.map((g) => (
        <section className="lp" key={g.t}>
          <p className="mono">{g.t.toUpperCase()} · {g.slugs.length} OF {total}</p>
          <p className="lp-time" style={{ marginBottom: 20 }}>{g.d}</p>
          <div className="lp-work">{g.slugs.map((s) => bySlug[s]).filter(Boolean).map((c) => (<Link key={c.slug} href={`/work/${c.slug}`}><b>{c.name} <Arr d="ne" /></b><span>{c.line}</span></Link>))}</div>
        </section>
      ))}

      <section className="lp">
        <p className="mono">TIME BACK, ESTIMATED</p>
        <div className="lp-grid">
          {clients.filter((c) => c.footnote).map((c) => (
            <div key={c.slug}><span className="mono">{c.name.toUpperCase()}</span><h2>{c.facts?.find((f) => /hours/.test(f))?.replace('*', '')}</h2><p>{c.footnote?.replace(/^\*/, '')}</p></div>
          ))}
        </div>
        <p className="lp-time"><b>Timelines.</b> Automations typically ship in 2 to 3 days, websites in 4 to 5 days and multi-agent systems in under a week. We confirm the exact timeline after scoping.</p>
      </section>

      <section className="lp">
        <p className="mono">QUESTIONS</p>
        <div className="lp-faq">{faqs.map((f) => (<details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>))}</div>
        <div className="cta-row" style={{ marginTop: 28 }}><a href={BOOKING_URL} target="_blank" rel="noreferrer" className="btn k">Book a 30-min call</a><ChatButton className="btn">Chat with a founder</ChatButton></div>
      </section>
    </>
  );
}
