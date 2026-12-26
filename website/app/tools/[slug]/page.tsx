import { seoTitle } from '@/lib/site';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ResourcePage from '@/components/ResourcePage';
import Calculator from '@/components/tools/Calculators';
import Directory from '@/components/tools/Directory';
import { TOOLS, toolBySlug } from '@/lib/resources/tools';
import { isLive } from '@/lib/resources/release';
import { directoryFor } from '@/lib/resources/directory';
import { VOICE_CHECKED, WA_CHECKED } from '@/lib/resources/rates';
import { FACTS_CHECKED_LABEL } from '@/lib/guides';

export const dynamicParams = false;
export const generateStaticParams = () => TOOLS.filter(isLive).map((t) => ({ slug: t.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const t = toolBySlug((await params).slug);
  if (!t) return {};
  return { title: seoTitle(t.title), description: t.description, alternates: { canonical: `/tools/${t.slug}` } };
}

const CHECKED: Record<string, string> = {
  'ai-calling-cost-calculator': VOICE_CHECKED, 'ai-vs-human-calling-cost': VOICE_CHECKED, 'whatsapp-api-cost-calculator': WA_CHECKED,
  'automation-savings-calculator': 'December 2026', 'cod-rto-cost-calculator': WA_CHECKED,
  'missed-call-cost-calculator': 'December 2026', 'telecaller-dialling-time-calculator': 'December 2026', 'call-quality-coverage-calculator': 'December 2026',
  'self-hosted-voice-ai-cost-calculator': VOICE_CHECKED, 'voice-ai-companies-india': `${FACTS_CHECKED_LABEL} to ${WA_CHECKED}`,
  'whatsapp-api-providers-india': `${FACTS_CHECKED_LABEL} to ${WA_CHECKED}`, 'call-centre-software-india': FACTS_CHECKED_LABEL,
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
      {t.kind === 'calculator' ? <Calculator slug={t.slug} /> : <Directory {...directoryFor(t.slug)} />}
      {t.example && (<><h2>{t.example.h}</h2>{t.example.p.map((x) => <p key={x}>{x}</p>)}</>)}
      <h2>{t.kind === 'calculator' ? 'How the numbers work' : 'How the directory is made'}</h2>
      <ul>{t.method.map((m) => <li key={m}>{m}</li>)}</ul>
    </ResourcePage>
  );
}
