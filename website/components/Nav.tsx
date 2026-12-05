'use client';
import Link from 'next/link';
import Arr from '@/components/Arr';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import type { NavMenu, NavItem } from '@/lib/nav';

const links = [['Work', '/work'], ['Services', '/services'], ['Locations', '/locations'], ['Resources', '/guides'], ['Studio', '/studio'], ['Contact', '/contact']];

// City and area pages live under /services/<slug>, but belong to Locations in the menu.
const PLACE = /^\/services\/[^/]*(gurugram|gurgaon|mumbai|bangalore|delhi|noida)/;
const current = (path: string, h: string) =>
  h === '/' ? path === '/' : h === '/services' ? (path.startsWith(h) && !PLACE.test(path)) || /^\/(industries|integrations)/.test(path) : h === '/guides' ? /^\/(guides|tools)/.test(path) : h === '/locations' ? path.startsWith(h) || PLACE.test(path) : path.startsWith(h);

// Guides that have not moved yet still live on their old domains, so some menu links are absolute.
const Item = ({ i }: { i: NavItem }) => (i.href.startsWith('http')
  ? <a href={i.href}>{i.label}{i.note && <span className="mono">{i.note}</span>}</a>
  : <Link href={i.href}>{i.label}{i.note && <span className="mono">{i.note}</span>}</Link>);

export default function Nav({ menus = {} }: { menus?: Record<string, NavMenu> }) {
  const path = usePathname();
  const [hide, setHide] = useState(false);
  const [menu, setMenu] = useState(false);
  useEffect(() => { setMenu(false); }, [path]);
  useEffect(() => { document.documentElement.style.overflow = menu ? 'hidden' : ''; return () => { document.documentElement.style.overflow = ''; }; }, [menu]);
  useEffect(() => {
    let last = 0;
    const on = () => { const y = window.scrollY; setHide(y > 200 && y > last); last = y; };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <header className={`nav ${hide && !menu ? 'hide' : ''}`}>
      <div className="nav-in">
        <Link href="/" className="brand" aria-label="Aperture Studio home"><span className="markimg" style={{ width: 26, height: 26 }} />Aperture Studio</Link>
        <nav className="nav-links" aria-label="Primary">
          {links.map(([l, h]) => {
            const m = menus[h];
            const top = <Link href={h} aria-current={current(path, h) ? 'page' : undefined}>{l}</Link>;
            if (!m) return <div key={h} className="nav-item">{top}</div>;
            return (
              <div key={h + path} className={`nav-item has-drop${m.cols.length > 2 ? ' wide' : ''}`}>
                {top}
                <div className="drop">
                  <div className="drop-in">
                    {m.cols.map((c, ci) => (
                      <ul key={ci}>
                        {c.head && <li className="mono drop-h">{c.head}</li>}
                        {c.items.map((i) => <li key={i.href}><Item i={i} /></li>)}
                      </ul>
                    ))}
                    <div className="drop-all">{[m.all, ...(m.more || [])].map((a) => <Link key={a.href} href={a.href}>{a.label} <Arr d="r" /></Link>)}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </nav>
        <div className="nav-r">
          <button className="kbd" onClick={() => window.dispatchEvent(new Event('aperture:palette'))} aria-label="Open search">CTRL K</button>
          <Link href="/contact" className="pill talk">Talk to us <Arr d="ne" /></Link>
          <button className="burger" aria-expanded={menu} aria-label={menu ? 'Close menu' : 'Open menu'} onClick={() => setMenu((m) => !m)}>{menu ? 'CLOSE' : 'MENU'}</button>
        </div>
      </div>
      {menu && (
        <nav className="sheet" aria-label="Mobile" data-lenis-prevent>
          {[['Home', '/'], ...links].map(([l, h], i) => (
            <Link key={h} href={h} aria-current={current(path, h) ? 'page' : undefined}><span className="mono">0{i + 1}</span>{l}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}
