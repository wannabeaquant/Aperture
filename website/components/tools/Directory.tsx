'use client';
import { useMemo, useState } from 'react';
import type { DirEntry } from '@/lib/resources/directory';

/** Filterable list of directory entries. Every entry is rendered in the HTML; filters only hide rows. */
export default function Directory({ entries, types }: { entries: DirEntry[]; types: readonly string[] }) {
  const [q, setQ] = useState('');
  const [type, setType] = useState('');
  const [priced, setPriced] = useState(false);
  const shown = useMemo(() => {
    const t = q.trim().toLowerCase();
    return new Set(entries.filter((e) => (!type || e.type === type) && (!priced || e.pricing) &&
      (!t || [e.name, e.hq, e.languages, ...e.offers].join(' ').toLowerCase().includes(t))).map((e) => e.name));
  }, [entries, q, type, priced]);
  return (
    <>
      <div className="dir-bar">
        <input type="search" placeholder="Search by name, language or what it does" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search the directory" />
        <select value={type} onChange={(e) => setType(e.target.value)} aria-label="Type of company">
          <option value="">All types</option>
          {types.map((t) => <option key={t}>{t}</option>)}
        </select>
        <label className="calc-chk"><input type="checkbox" checked={priced} onChange={(e) => setPriced(e.target.checked)} /> Publishes prices</label>
        <span className="mono">{shown.size} of {entries.length}</span>
      </div>
      <div className="dir-list">
        {entries.map((e) => (
          <article key={e.name} className="doc-card" hidden={!shown.has(e.name)}>
            <p className="rank">{e.type}{e.hq ? ` · ${e.hq}` : ''}{e.publisher ? ' · Publisher of this directory' : ''}</p>
            <h3><a href={e.url} target="_blank" rel="noopener">{e.name}</a></h3>
            {e.offers.slice(0, 2).map((o) => <p key={o}>{o}</p>)}
            {e.languages && <p className="meta"><b>Languages:</b> {e.languages}</p>}
            {e.pricing && <p className="meta"><b>Published pricing:</b> {e.pricing}</p>}
            <p className="src">Source: {e.sources.map((s, i) => <span key={s.url}>{i ? ', ' : ''}<a href={s.url} target="_blank" rel="noopener nofollow">{s.label}</a></span>)}
              {e.guides.length > 0 && <> · Compared in: {e.guides.map((g, i) => <span key={g.url}>{i ? ', ' : ''}<a href={g.url}>{g.label}</a></span>)}</>}
            </p>
          </article>
        ))}
      </div>
    </>
  );
}
