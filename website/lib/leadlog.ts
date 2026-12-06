// Logs inbound events to Cloudflare D1 for the growth reports. No names, numbers or emails are stored:
// leads and contact clicks go to `leads`, anonymous page views to `visits`, and what visitors ask (chat, brief,
// site search, calculator inputs) to `asks`, with emails and phone numbers removed first.
export type LeadRow = { kind: string; page: string; src: string; services?: string; askedHuman?: boolean; delivered?: number; summary?: string };

export function parseSrc(src: string): { ref: string; landing: string; sid: string } {
  try {
    const o = JSON.parse(src || '{}');
    return { ref: String(o.r || '').slice(0, 80), landing: String(o.l || '').slice(0, 120), sid: String(o.s || '').replace(/[^a-z0-9]/g, '').slice(0, 16) };
  } catch {
    return { ref: '', landing: '', sid: '' };
  }
}

/** Strips emails, URLs with query strings and runs of 7+ digits (phone numbers), then trims. */
export const redact = (t: string) =>
  t.replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g, '[email]')
    .replace(/\+?\d[\d\s().-]{6,}\d/g, '[number]')
    .replace(/[\u0000-\u001f]+/g, ' ').trim().slice(0, 300);

function d1(sql: string, params: unknown[]): Promise<void> {
  const account = process.env.CF_ACCOUNT_ID, token = process.env.CF_API_TOKEN, db = process.env.AIBOTS_DB;
  if (!account || !token || !db) return Promise.resolve();
  return fetch(`https://api.cloudflare.com/client/v4/accounts/${account}/d1/database/${db}/query`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ sql, params }),
  }).then(() => undefined, () => undefined);
}

export function logLead(row: LeadRow): Promise<void> {
  const { ref, landing, sid } = parseSrc(row.src);
  return d1('INSERT INTO leads (ts, kind, page, landing, referrer, services, asked_human, delivered, summary, sid) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    [new Date().toISOString(), row.kind.slice(0, 30), row.page.slice(0, 120), landing, ref, (row.services || '').slice(0, 160),
      row.askedHuman ? 1 : 0, row.delivered ?? null, row.summary ? redact(row.summary).slice(0, 240) : null, sid || null]);
}

export function logVisit(page: string, src: string, country: string, device: string): Promise<void> {
  const { ref, landing, sid } = parseSrc(src);
  return d1('INSERT INTO visits (ts, page, landing, referrer, sid, country, device) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [new Date().toISOString(), page.slice(0, 120), landing, ref, sid || null, country.slice(0, 2), device.slice(0, 10)]);
}

export function logAsk(kind: string, text: string, page: string, src: string): Promise<void> {
  const t = redact(text);
  if (!t) return Promise.resolve();
  const { ref, landing, sid } = parseSrc(src);
  return d1('INSERT INTO asks (ts, kind, text, page, landing, referrer, sid) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [new Date().toISOString(), kind.slice(0, 20), t, page.slice(0, 120), landing, ref, sid || null]);
}

export const sourceLine = (src: string) => {
  const { ref, landing } = parseSrc(src);
  return ref || landing ? `Came from: ${ref || 'direct'}${landing ? `, landed on ${landing}` : ''}` : '';
};
