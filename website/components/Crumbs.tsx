import Link from 'next/link';
import { abs } from '@/lib/site';

export type Crumb = { name: string; href: string };

/** Visible breadcrumb trail. The last item is the current page. Pair with crumbSchema() in the page's JSON-LD. */
export default function Crumbs({ items, right }: { items: Crumb[]; right?: React.ReactNode }) {
  const all = [{ name: 'Home', href: '/' }, ...items];
  return (
    <div className="fig mono crumbs">
      <nav aria-label="Breadcrumb">
        <ol>
          {all.map((c, i) => (
            <li key={c.href}>{i < all.length - 1 ? <Link href={c.href}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}</li>
          ))}
        </ol>
      </nav>
      {right ? <span className="crumbs-r">{right}</span> : null}
    </div>
  );
}

export const crumbSchema = (items: Crumb[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Home', href: '/' }, ...items].map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.href) })),
});
