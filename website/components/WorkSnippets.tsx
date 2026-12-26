import { mediaFor, mediaHeading } from '@/lib/work-media';

/** Call clips, screens and recordings of our own work. Nothing loads or plays until the visitor presses play. */
export default function WorkSnippets({ slug }: { slug: string }) {
  const items = mediaFor(slug);
  if (!items.length) return null;
  return (
    <div className="snips" id="our-work">
      <h2 className="lp-h2">{mediaHeading(items)}</h2>
      <div className="snip-grid">
        {items.map((m) => (
          <figure key={m.id}>
            <span className="mono">{m.tag}</span>
            <h3>{m.title}</h3>
            <p>{m.what}</p>
            {m.kind === 'audio' && <audio controls preload="none" src={m.src} aria-label={m.title} />}
            {m.kind === 'video' && <video controls muted playsInline preload="none" src={m.src} poster={m.poster} width={m.size?.[0]} height={m.size?.[1]} aria-label={m.title} />}
            {m.kind === 'image' && <a href={m.src} target="_blank" rel="noopener"><img src={m.src} alt={`${m.title}: ${m.what}`} width={m.size?.[0]} height={m.size?.[1]} loading="lazy" /></a>}
            {m.lines && <details><summary>Read the transcript</summary>{m.lines.map(([who, t]) => (<p key={t}><b>{who}:</b> {t}</p>))}</details>}
            <figcaption>{m.note}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
