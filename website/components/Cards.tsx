import Link from 'next/link';
import Arr from '@/components/Arr';

export type Card = { href: string; label: string; title: string; blurb: string; go?: string; wide?: boolean };

/** Full-width grid of linked cards for hub pages. Columns fill the width at any screen size. */
export default function Cards({ items, cols = 3 }: { items: Card[]; cols?: 3 | 4 }) {
  return (
    <div className={`cards c${cols}`}>
      {items.map((c) => (
        <Link key={c.href} href={c.href} className={c.wide ? 'card wide' : 'card'}>
          <span className="mono">{c.label}</span>
          <h2>{c.title}</h2>
          <p>{c.blurb}</p>
          <span className="go">{c.go || 'Open'} <Arr d="r" /></span>
        </Link>
      ))}
    </div>
  );
}
