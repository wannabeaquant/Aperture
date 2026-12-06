import { NextRequest, NextResponse } from 'next/server';
import { logAsk, logLead, logVisit } from '@/lib/leadlog';
import { classify } from '@/lib/aibots';

export const runtime = 'nodejs';

const CLICKS = new Set(['whatsapp_click', 'call_click', 'booking_click', 'email_click']);
const ASKS = new Set(['search', 'tool']);

/**
 * Anonymous site events: contact clicks, page views, site searches and calculator runs, each with the page and
 * where the visit came from. Bots and scripts are dropped. No IP address, user agent or cookie is stored.
 */
export async function POST(req: NextRequest) {
  let b: Record<string, unknown> = {};
  try { b = JSON.parse(await req.text()); } catch { return new NextResponse(null, { status: 204 }); }
  const kind = String(b.kind || '');
  const page = String(b.page || '').slice(0, 120);
  const src = String(b.src || '').slice(0, 300);
  if (CLICKS.has(kind)) await logLead({ kind, page, src });
  else if (kind === 'view' || ASKS.has(kind)) {
    if (classify(req.headers.get('user-agent') || '')) return new NextResponse(null, { status: 204 });
    if (kind === 'view') {
      const mobile = /Mobi|Android/i.test(req.headers.get('user-agent') || '');
      await logVisit(page, src, req.headers.get('x-vercel-ip-country') || '', mobile ? 'mobile' : 'desktop');
    } else await logAsk(kind, String(b.text || ''), page, src);
  }
  return new NextResponse(null, { status: 204 });
}
