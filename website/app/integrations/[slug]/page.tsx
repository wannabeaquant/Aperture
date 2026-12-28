import { seoTitle } from '@/lib/site';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ResourcePage from '@/components/ResourcePage';
import WorkSnippets from '@/components/WorkSnippets';
import { INTEGRATIONS, INTEGRATIONS_CHECKED, integrationBySlug } from '@/lib/resources/integrations';
import { isLive } from '@/lib/resources/release';

export const dynamicParams = false;
export const generateStaticParams = () => INTEGRATIONS.filter(isLive).map((i) => ({ slug: i.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const i = integrationBySlug((await params).slug);
  if (!i) return {};
  return { title: seoTitle(i.title), description: i.description, alternates: { canonical: `/integrations/${i.slug}`, types: { 'text/markdown': `/integrations/${i.slug}.md` } } };
}

export default async function IntegrationPage({ params }: { params: Promise<{ slug: string }> }) {
  const i = integrationBySlug((await params).slug);
  if (!i || !isLive(i)) notFound();
  return (
    <ResourcePage path={`/integrations/${i.slug}`} trail={[{ name: 'Integrations', href: '/integrations' }, { name: i.name, href: `/integrations/${i.slug}` }]}
      h1={i.h1} title={i.title} description={i.description} answer={i.answer} checked={INTEGRATIONS_CHECKED} faqs={i.faqs} related={i.related}
      sources={i.sources.map((s) => ({ label: s.label, href: s.url }))} topic={i.keyword}>
      <h2>How the connection works</h2>
      <ul>{i.how.map((h) => <li key={h}>{h}</li>)}</ul>
      <h2>What we build with {i.name}</h2>
      {i.builds.map((b) => <div key={b.t} className="doc-tip"><h3>{b.t}</h3><p>{b.d}</p></div>)}
      <WorkSnippets slug={i.slug} />
      <h2>Before you start</h2>
      <ul>{i.limits.map((l) => <li key={l}>{l}</li>)}</ul>
      <p>{i.name} is a product of <a href={i.vendorUrl} target="_blank" rel="noopener nofollow">{i.vendor}</a>. Aperture Studio is an independent builder and is not affiliated with {i.vendor}. Details above are from {i.vendor}’s own documentation, checked on {INTEGRATIONS_CHECKED}.</p>
    </ResourcePage>
  );
}
