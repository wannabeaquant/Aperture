import { seoTitle } from '@/lib/site';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ResourcePage from '@/components/ResourcePage';
import WorkSnippets from '@/components/WorkSnippets';
import { INDUSTRIES, industryBySlug } from '@/lib/resources/industries';
import { isLive } from '@/lib/resources/release';

export const dynamicParams = false;
export const generateStaticParams = () => INDUSTRIES.filter(isLive).map((i) => ({ slug: i.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const i = industryBySlug((await params).slug);
  if (!i) return {};
  return { title: seoTitle(i.title), description: i.description, alternates: { canonical: `/industries/${i.slug}`, types: { 'text/markdown': `/industries/${i.slug}.md` } } };
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const i = industryBySlug((await params).slug);
  if (!i || !isLive(i)) notFound();
  return (
    <ResourcePage path={`/industries/${i.slug}`} trail={[{ name: 'Industries', href: '/industries' }, { name: i.name, href: `/industries/${i.slug}` }]}
      h1={i.h1} title={i.title} description={i.description} answer={i.answer} checked="December 2026" faqs={i.faqs} related={i.related} sources={i.sources} topic={i.keyword}>
      <h2>What AI takes over</h2>
      {i.jobs.map((j) => <div key={j.t} className="doc-tip"><h3>{j.t}</h3><p>{j.d}</p></div>)}
      <h2>{i.flow.h}</h2>
      <ol className="doc-steps">{i.flow.steps.map((s) => <li key={s}>{s}</li>)}</ol>
      <WorkSnippets slug={i.slug} />
      {i.sections.map((s) => (<section key={s.h}><h2>{s.h}</h2>{s.p.map((x) => <p key={x}>{x}</p>)}
        {s.table && <div className="doc-tbl"><table><thead><tr>{s.table.head.map((h) => <th key={h}>{h}</th>)}</tr></thead><tbody>{s.table.rows.map((r) => <tr key={r[0]}>{r.map((c, n) => n === 0 ? <th key={n} scope="row">{c}</th> : <td key={n}>{c}</td>)}</tr>)}</tbody></table></div>}
      </section>))}
      {i.proof && (<>
        <h2>Related client work</h2>
        {i.proof.map((c) => <article key={c.slug} className="doc-card"><h3><Link href={`/work/${c.slug}`}>{c.name}</Link></h3><p>{c.why}</p></article>)}
      </>)}
    </ResourcePage>
  );
}
