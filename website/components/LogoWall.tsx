import Link from 'next/link';
import { clients } from '@/lib/data';

// Brands on the wall that have no case study page. Each links to the brand's own site.
const more = [
  { name: 'Rasen AI', href: 'https://rasen.ai', logo: '/logos/rasen.webp', cls: 'lg-rasen' },
  { name: 'OWRA M&C', href: 'https://owra-site.vercel.app', logo: '/logos/owra.webp', cls: 'lg-owra' },
  { name: 'DezinePro', href: 'https://dezinepro.com', logo: '/logos/dezinepro.png', cls: 'lg-dezinepro' },
  { name: 'Glad U Came', href: 'https://www.gladucame.in', logo: '/logos/gladucame.png', cls: 'lg-guc' },
];

/** Every client, as a logo where we have one and as a set wordmark where we do not. */
export default function LogoWall() {
  return (
    <div className="logos">
      {clients.map((c) => (
        <Link key={c.slug} href={`/work/${c.slug}`} data-cur="OPEN" aria-label={c.name}>
          {c.wordmark === 'aigtm' ? <span className="aigtm" aria-label={c.name}><b>AIGTM</b><i>Channel</i></span> : c.logo ? (<span className="lg-pair"><img src={c.logo} alt={c.name} loading="lazy" className={c.logoClass} />{c.logoText && <b className="lg-text">{c.logoText}</b>}</span>) : <span className="wordmark">{c.name}</span>}
        </Link>
      ))}
      {more.map((b) => (
        <a key={b.name} href={b.href} target="_blank" rel="noopener" data-cur="OPEN" aria-label={b.name}><img src={b.logo} alt={b.name} loading="lazy" className={b.cls} /></a>
      ))}
    </div>
  );
}
