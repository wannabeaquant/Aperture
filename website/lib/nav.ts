// Dropdown menus for the top navigation. Built on the server (layout.tsx) and passed to the client Nav as plain data,
// so the page data itself is not shipped to the browser.
import { clients } from './data';
import { landings } from './landing';
import { CITIES, isLocation } from './locations';
import { canonical } from './guides';
import { guideGroups } from './guides/groups';

export type NavItem = { label: string; href: string; note?: string };
export type NavMenu = { cols: { head?: string; items: NavItem[] }[]; all: NavItem };

// Short labels for the service pages; anything missing falls back to the page title.
const SHORT: Record<string, string> = {
  'ai-automation-agency-india': 'AI automation',
  'ai-agent-development': 'AI agents',
  'multi-agent-system-development': 'Multi-agent systems',
  'ai-voice-agent-development': 'AI voice agents',
  'ai-calling-software': 'AI calling software',
  'ai-receptionist': 'AI receptionist',
  'ai-calling-crm-for-bpo': 'AI calling for BPOs',
  'whatsapp-chatbot-development': 'WhatsApp chatbots',
  'ai-chatbot-development': 'AI chatbots',
  'n8n-automation-services': 'n8n automation',
  'custom-crm-development': 'Custom CRM',
  'bpo-crm-software': 'BPO CRM software',
};

const title = (s: string) => s.toLowerCase().replace(/^\w/, (c) => c.toUpperCase());
const guideLabel = (h1: string) => h1.replace(/\s*\(\d{4}\)/, '').replace(/ in India\b/, '');

export function navMenus(): Record<string, NavMenu> {
  const svc = landings.filter((l) => !isLocation(l)).map((l) => ({ label: SHORT[l.slug] || l.title, href: `/services/${l.slug}` }));
  const half = Math.ceil(svc.length / 2);
  return {
    '/work': {
      cols: [{ items: clients.slice(0, 6).map((c) => ({ label: c.name, href: `/work/${c.slug}`, note: title(c.sector.split(' / ')[0]) })) }],
      all: { label: 'All work', href: '/work' },
    },
    '/services': {
      cols: [{ items: svc.slice(0, half) }, { items: svc.slice(half) }],
      all: { label: 'All services', href: '/services' },
    },
    '/locations': {
      cols: [{ items: CITIES.map((c) => ({ label: c.name, href: `/services/${c.slug}` })) }],
      all: { label: 'All locations', href: '/locations' },
    },
    '/guides': {
      cols: guideGroups().slice(0, 3).map((gr) => ({ head: gr.name, items: gr.items.slice(0, 4).map((g) => ({ label: guideLabel(g.h1), href: canonical(g) })) })),
      all: { label: 'All guides', href: '/guides' },
    },
  };
}
