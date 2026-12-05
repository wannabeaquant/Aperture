// The voice AI directory (/tools/voice-ai-companies-india) is built from the vendor entries already researched for the
// guides, so it never states a fact the guides don't. Adding a guide with voice vendors: add its slug to FROM.
import { guides, canonical, APERTURE, type Guide } from '@/lib/guides';

const FROM = [
  'best-ai-voice-agents-india', 'ai-voice-agent-cost-india', 'custom-ai-calling-agent-vs-platform-india',
  'self-hosted-voice-ai-india', 'exotel-knowlarity-alternatives-ai-calling', 'best-call-center-software-india',
];

const SAME: Record<string, string> = { 'Bolna On-prem': 'Bolna', 'Ozonetel CloudAgent': 'Ozonetel' };

export const TYPES = ['Voice AI platform', 'Cloud telephony and contact centre', 'Sales and call quality software', 'Custom builder'] as const;
export type DirType = string;
const TYPE: Record<string, DirType> = {
  Bolna: 'Voice AI platform', 'Ringg AI': 'Voice AI platform', 'Sarvam AI': 'Voice AI platform', 'Gnani.ai': 'Voice AI platform',
  Tabbly: 'Voice AI platform', Edesy: 'Voice AI platform', 'VEXYL AI': 'Voice AI platform', Dograh: 'Voice AI platform', Haptik: 'Voice AI platform',
  Exotel: 'Cloud telephony and contact centre', Knowlarity: 'Cloud telephony and contact centre', MyOperator: 'Cloud telephony and contact centre',
  Ozonetel: 'Cloud telephony and contact centre', Plivo: 'Cloud telephony and contact centre', 'Tata Tele Business Smartflo': 'Cloud telephony and contact centre',
  Acefone: 'Cloud telephony and contact centre', Convin: 'Sales and call quality software', LeadSquared: 'Sales and call quality software',
};

export type DirEntry = {
  name: string; url: string; type: DirType; hq?: string; offers: string[]; languages?: string; pricing?: string;
  sources: { label: string; url: string }[]; guides: { label: string; url: string }[]; publisher?: boolean;
};

export function directory(): DirEntry[] {
  const by = new Map<string, DirEntry>();
  const src = FROM.map((s) => guides.find((g) => g.slug === s)).filter(Boolean) as Guide[];
  for (const g of src) {
    for (const v of g.vendors) {
      const name = SAME[v.name] || v.name;
      const e = by.get(name) || { name, url: v.url, type: TYPE[name] || 'Voice AI platform', offers: [], sources: [], guides: [] };
      if (!e.offers.includes(v.focus)) e.offers.push(v.focus);
      e.hq ||= v.hq;
      e.languages ||= v.languages;
      // The cost guide states prices most precisely, so it wins.
      if (v.pricing && (!e.pricing || g.kind === 'cost')) e.pricing = v.pricing;
      if (!e.sources.some((s) => s.url === v.source)) e.sources.push({ label: new URL(v.source).hostname.replace(/^www\./, ''), url: v.source });
      if (!e.guides.some((x) => x.url === canonical(g))) e.guides.push({ label: g.h1, url: canonical(g) });
      by.set(name, e);
    }
  }
  // Listed from Rasen's own site and docs; it publishes no pricing, languages or head office.
  by.set('Rasen AI', {
    name: 'Rasen AI', url: 'https://rasen.ai', type: 'Voice AI platform',
    offers: ['Voice agents that are evaluated on production calls and improved from them, with an API for agents, calls, transcripts, recordings and outbound campaigns, and carrier or SIP telephony connections. Its site says it is opening early access to a small number of teams.'],
    sources: [{ label: 'rasen.ai', url: 'https://rasen.ai/' }, { label: 'docs.rasen.ai', url: 'https://docs.rasen.ai/' }], guides: [],
  });
  const list = [...by.values()].sort((a, b) => (TYPES as readonly string[]).indexOf(a.type) - (TYPES as readonly string[]).indexOf(b.type) || a.name.localeCompare(b.name));
  list.push({
    name: 'Aperture Studio', url: APERTURE.url, type: 'Custom builder', hq: 'Gurugram',
    offers: ['Builds custom voice agents and AI calling into a business’s own CRM, dialer and reporting, with transfer to a person. Built the operating system with AI calling in five languages for Calling 24o7, a 700-person BPO.'],
    languages: 'Hindi, English and regional languages; five languages in production BPO work',
    pricing: 'Quoted after a short scoping call. Build, hosting and AI usage are stated separately.',
    sources: [{ label: 'aperturecm.in', url: `${APERTURE.url}/work/calling-24o7` }], guides: [], publisher: true,
  });
  return list;
}

// The WhatsApp and call centre directories follow the same rule: facts come only from the guides' vendor entries.
type Spec = { from: string[]; types: string[]; typeOf: Record<string, string>; publisher: Omit<DirEntry, 'type' | 'guides' | 'name' | 'url' | 'publisher'> };

const WA_PLATFORM = 'WhatsApp API platform';
const ENTERPRISE = 'Enterprise conversational AI';
const BUILDER = 'Custom builder';
const SUITE = 'Cloud telephony and contact centre';
const QA = 'Sales and call quality software';

export const SPECS: Record<string, Spec> = {
  'whatsapp-api-providers-india': {
    from: ['best-whatsapp-chatbot-providers-india', 'whatsapp-chatbot-cost-india'],
    types: [WA_PLATFORM, ENTERPRISE, BUILDER],
    typeOf: { Interakt: WA_PLATFORM, WATI: WA_PLATFORM, AiSensy: WA_PLATFORM, Gallabox: WA_PLATFORM, Gupshup: WA_PLATFORM, 'Yellow.ai': ENTERPRISE, Haptik: ENTERPRISE, 'Zartek Technologies': BUILDER },
    publisher: {
      hq: 'Gurugram',
      offers: ['Builds custom WhatsApp and chat assistants that answer from approved facts, qualify people and hand them to your team. Built one AI system for LiveDelite Interiors across Instagram, WhatsApp and inbound calls.'],
      pricing: 'Quoted after a short scoping call. Meta message charges and model usage are separate from the build.',
      sources: [{ label: 'aperturecm.in', url: `${APERTURE.url}/work/livedelite-interiors` }],
    },
  },
  'call-centre-software-india': {
    from: ['best-call-center-software-india'],
    types: [SUITE, QA, BUILDER],
    typeOf: { 'Ozonetel CloudAgent': SUITE, Exotel: SUITE, Knowlarity: SUITE, 'Tata Tele Business Smartflo': SUITE, Acefone: SUITE, Convin: QA, LeadSquared: QA },
    publisher: {
      hq: 'Gurugram',
      offers: ['Builds custom BPO operating systems. The platform built for Calling 24o7, a 700-person BPO, covers calling, CRM, workforce records, quality review, incentives and client reporting.'],
      languages: 'AI calling in five languages in production BPO work',
      pricing: 'Quoted per floor and module after scoping.',
      sources: [{ label: 'aperturecm.in', url: `${APERTURE.url}/work/calling-24o7` }],
    },
  },
};

export function directoryFor(slug: string): { entries: DirEntry[]; types: readonly string[] } {
  const spec = SPECS[slug];
  if (!spec) return { entries: directory(), types: TYPES };
  const by = new Map<string, DirEntry>();
  for (const s of spec.from) {
    const g = guides.find((x) => x.slug === s);
    if (!g) continue;
    for (const v of g.vendors) {
      if (!spec.typeOf[v.name]) continue; // rate cards such as Meta's are not companies to list
      const e = by.get(v.name) || { name: v.name, url: v.url, type: spec.typeOf[v.name], offers: [], sources: [], guides: [] };
      if (!e.offers.includes(v.focus)) e.offers.push(v.focus);
      e.hq ||= v.hq;
      e.languages ||= v.languages;
      if (v.pricing && (!e.pricing || g.kind === 'cost')) e.pricing = v.pricing;
      if (!e.sources.some((x) => x.url === v.source)) e.sources.push({ label: new URL(v.source).hostname.replace(/^www\./, ''), url: v.source });
      if (!e.guides.some((x) => x.url === canonical(g))) e.guides.push({ label: g.h1, url: canonical(g) });
      by.set(v.name, e);
    }
  }
  const entries = [...by.values()].sort((a, b) => spec.types.indexOf(a.type) - spec.types.indexOf(b.type) || a.name.localeCompare(b.name));
  entries.push({ name: 'Aperture Studio', url: APERTURE.url, type: BUILDER, guides: [], publisher: true, ...spec.publisher });
  return { entries, types: spec.types };
}
