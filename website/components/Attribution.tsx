'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { counted, firstTouch, track } from '@/lib/attrib';

const kindOf = (href: string) =>
  /wa\.me|whatsapp\.com/.test(href) ? 'whatsapp_click'
    : href.startsWith('tel:') ? 'call_click'
    : /calendly\.com/.test(href) ? 'booking_click'
    : href.startsWith('mailto:') ? 'email_click' : '';

/** Adds UTM tags to a Calendly link just before it opens, so each booking in Calendly shows where the visitor came
 *  from (referrer host), the page they landed on and the page they booked from. Nothing about the visitor is added. */
function tagBooking(a: HTMLAnchorElement) {
  try {
    const t = JSON.parse(firstTouch() || '{}') as { r?: string; l?: string };
    const u = new URL(a.href);
    u.searchParams.set('utm_source', (t.r || 'direct').slice(0, 80));
    u.searchParams.set('utm_medium', 'website');
    u.searchParams.set('utm_campaign', (t.l || '').split('?')[0].slice(0, 100) || '/');
    u.searchParams.set('utm_content', location.pathname.slice(0, 100));
    a.href = u.toString();
  } catch { /* leave the link as it is */ }
}

/** Records the visit's first-touch source, counts each page view anonymously, and beacons contact clicks (WhatsApp, call, booking, email). */
export default function Attribution() {
  const path = usePathname();
  useEffect(() => { track('view', '', path); }, [path]);
  useEffect(() => {
    firstTouch();
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!a) return;
      const kind = kindOf(a.getAttribute('href') || '');
      if (kind === 'booking_click') tagBooking(a);
      if (!kind || !counted()) return;
      const body = JSON.stringify({ kind, page: location.pathname.slice(0, 120), src: firstTouch() });
      try { navigator.sendBeacon('/api/event', new Blob([body], { type: 'application/json' })); } catch { /* ignore */ }
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);
  return null;
}
