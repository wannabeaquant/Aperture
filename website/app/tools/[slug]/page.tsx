import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ResourcePage from '@/components/ResourcePage';
import Calculator from '@/components/tools/Calculators';
import Directory from '@/components/tools/Directory';
import { TOOLS, toolBySlug } from '@/lib/resources/tools';
import { isLive } from '@/lib/resources/release';
import { directory, TYPES } from '@/lib/resources/directory';
import { VOICE_CHECKED, WA_CHECKED } from '@/lib/resources/rates';
import { FACTS_CHECKED_LABEL } from '@/lib/guides';

export const dynamicParams = false;
export const generateStaticParams = () => TOOLS.filter(isLive).map((t) => ({ slug: t.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const t = toolBySlug((await params).slug);
  if (!t) return {};
  return { title: { absolute: `${t.title} | Aperture Studio` }, description: t.description, alternates: { canonical: `/tools/${t.slug}` } };
}

const CHECKED: Record<string, string> = {
  'ai-calling-cost-calculator': VOICE_CHECKED, 'ai-vs-human-calling-cost': VOICE_CHECKED, 'whatsapp-api-cost-calculator': WA_CHECKED,
  'automation-savings-calculator': 'December 2026', 'voice-ai-companies-india': `${FACTS_CHECKED_LABEL} to ${WA_CHECKED}`,
};

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const t = toolBySlug((await params).slug);
  if (!t || !isLive(t)) notFound();
  return (
    <ResourcePage
      path={`/tools/${t.slug}`} trail={[{ name: 'Free tools', href: '/tools' }, { name: t.name, href: `/tools/${t.slug}` }]}
      h1={t.h1} title={t.title} description={t.description} answer={t.answer} checked={CHECKED[t.slug] || 'December 2026'}
      faqs={t.faqs} related={t.related} sources={t.sources?.map((s) => ({ label: s.label, href: s.url }))} topic={t.name} app={t.kind === 'calculator'}
    >
      {t.kind === 'calculator' ? <Calculator slug={t.slug} /> : <Directory entries={directory()} types={TYPES} />}
      <h2>{t.kind === 'calculator' ? 'How the numbers work' : 'How the directory is made'}</h2>
      <ul>{t.method.map((m) => <li key={m}>{m}</li>)}</ul>
    </ResourcePage>
  );
}
