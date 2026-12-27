import type { MetadataRoute } from 'next';
import { clients } from '@/lib/data';
import { landings } from '@/lib/landing';
import { abs } from '@/lib/site';
import { guides, moved } from '@/lib/guides';
import { updatedOf } from '@/lib/guides/guide-depth';
import { TOOLS } from '@/lib/resources/tools';
import { INDUSTRIES } from '@/lib/resources/industries';
import { INTEGRATIONS } from '@/lib/resources/integrations';
import { isLive, releasedOn } from '@/lib/resources/release';

// Date each page's visible content last changed (from git, not styling or schema edits). Change a date only when that
// page's content changes: Google and Bing ignore lastmod once it proves unreliable.
const WORK = '2026-11-26';
const WORK_DATES: Record<string, string> = {
  'calling-24o7': '2026-11-24',
  persuaders: '2026-11-24',
  'zero-capxai': '2026-11-24',
  'aigtm-channel': '2026-11-24',
  interioarty: '2026-11-24',
  'rsvd-capital': '2026-11-30',
};
const SERVICE = '2026-11-26';
const SERVICE_DATES: Record<string, string> = {
  'ai-voice-agent-development': '2026-11-30',
  'ai-calling-software': '2026-12-02',
  'ai-receptionist': '2026-12-02',
  'whatsapp-chatbot-development': '2026-12-02',
  'n8n-automation-services': '2026-12-02',
  'multi-agent-system-development': '2026-12-05',
  'ai-automation-agency-gurugram': '2026-12-02',
  'ai-calling-crm-for-bpo': '2026-12-02',
};

const entry = (path: string, date: string) => ({ url: abs(path), lastModified: new Date(date) });

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    entry('/', '2026-11-30'),
    entry('/work', '2026-10-17'),
    entry('/services', '2026-12-02'),
    entry('/studio', '2026-11-30'),
    entry('/team/atharva-singh', '2026-12-04'),
    entry('/contact', '2026-11-22'),
    ...clients.map((c) => entry(`/work/${c.slug}`, WORK_DATES[c.slug] ?? WORK)),
    entry('/project-data', '2026-11-30'),
    entry('/privacy', '2026-11-27'),
    entry('/locations', '2026-12-05'),
    entry('/guides', '2026-12-05'),
    entry('/guides/methodology', '2026-12-05'),
    ...guides.filter(moved).map((g) => entry(`/guides/${g.slug}`, updatedOf(g).iso)),
    ...[['/tools', TOOLS], ['/industries', INDUSTRIES], ['/integrations', INTEGRATIONS]].flatMap(([base, items]) => {
      const live = (items as { slug: string; wave: number; updated?: string }[]).filter(isLive);
      if (!live.length) return [];
      const first = releasedOn(live.reduce((a, b) => (a.wave < b.wave ? a : b)));
      return [entry(base as string, first), ...live.map((x) => entry(`${base}/${x.slug}`, x.updated ?? releasedOn(x)))];
    }),
    ...landings.map((l) => entry(`/services/${l.slug}`, SERVICE_DATES[l.slug] ?? (l.place ? '2026-12-02' : SERVICE))),
  ];
}
