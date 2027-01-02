'use client';
import { useEffect, useRef } from 'react';

// Letter widths of Archivo 900 in em, so the right size is in the page before any script runs. Kerning is left out: the
// script corrects that last percent or so.
const WIDE: Record<string, number> = { F: .667, G: .833, H: .833, I: .369, J: .667, K: .833, L: .667, M: .972, N: .833, O: .833, E: .722, P: .722, Q: .833, S: .722, T: .722, U: .833, W: 1, Z: .722, ' ': .18, '"': .497, "'": .278, '&': .889, '.': .333, ',': .333, '-': .333, '+': .66, '/': .306, '(': .389, ')': .389, '?': .611, '!': .333, ':': .333 };
const ems = (line: string, spacing: number) => [...line.toUpperCase()].reduce((w, ch) => w + (WIDE[ch] ?? (/[0-9]/.test(ch) ? .667 : .778)) + spacing, 0);

/**
 * Display text that is always sized to fit its container.
 * Lines never wrap and words are never split. The widest line is measured and the
 * font size is scaled so it fills the available width (capped at `max`), on every screen.
 * Quotation marks live inside the first and last line, so they can never drop onto a new line.
 */
export default function Fit({ lines, max = 240, min = 14, as: Tag = 'p', className = '', now = false }: {
  lines: string[]; max?: number; min?: number; as?: 'h1' | 'h2' | 'p'; className?: string; now?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const widestEm = Math.max(...lines.map((l) => ems(l, /\bbig\b/.test(className) ? -.045 : -.055)));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      const avail = el.clientWidth;
      if (!avail) return;
      el.style.setProperty('--fs', '100px');
      let widest = 0;
      el.querySelectorAll<HTMLElement>('.fit-t').forEach((t) => { widest = Math.max(widest, t.getBoundingClientRect().width); });
      if (!widest) return;
      const size = Math.max(min, Math.min(max, (100 * avail) / widest - 0.5));
      el.style.setProperty('--fs', `${size.toFixed(2)}px`);
      el.classList.add('fitted');
    };
    // Measuring forces a layout of the page, so lines further down are measured only when they come near the screen.
    const ro = new ResizeObserver(fit);
    const start = () => { fit(); ro.observe(el); document.fonts?.ready.then(fit); };
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { near.disconnect(); start(); } }, { rootMargin: '600px 0px' });
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect(); } }, { threshold: 0.15 });
    if (now) start(); else { near.observe(el); io.observe(el); }
    return () => { ro.disconnect(); near.disconnect(); io.disconnect(); };
  }, [max, min, now, lines.join('|')]);

  return (
    // @ts-expect-error polymorphic ref
    <Tag ref={ref} className={`fit ${now ? 'now ' : ''}${className}`} style={{ '--fs': `clamp(${min}px, calc(100cqw / ${widestEm.toFixed(3)} - .5px), ${max}px)` }}>
      {lines.map((l, i) => (
        <span className="mk" key={i}><span style={{ transitionDelay: `${i * 80}ms`, animationDelay: `${i * 80}ms` }}><b className="fit-t">{l}</b></span></span>
      ))}
    </Tag>
  );
}
