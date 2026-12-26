// Shared by the service and city pages and their Markdown versions. Facts only from lib/data.ts; no Aperture prices.

/** Shown under the short answer on every service and city page. */
export const PROOF = ['More than 30 clients across six industries', 'A 700-person BPO runs on a system we built', 'Automations typically ship in 2 to 3 days'];

/** What a buyer gets after booking the call. */
export const AFTER = [
  { t: 'A 30-minute call', d: 'A founder asks how the work is done today and which tools your team uses. If you can, share the sheet, inbox or CRM where it happens.' },
  { t: 'Scope and quote', d: 'We tell you what we would build first, what it costs and when you would see it. Running costs such as calls, messages or AI usage are listed separately.' },
  { t: 'First working version', d: 'Automations usually reach you in 2 to 3 days. Larger systems are dated in the quote, and you test each version on your own data.' },
];

export const COST_NOTE = 'We don’t publish a rate card. For a rough number before the call, see the';


/** Where a buyer can get a rough cost before the call. Every path is a live page on this site. */
const automation = [{ href: '/guides/ai-automation-cost-india', label: 'guide to AI automation cost in India' }, { href: '/tools/automation-savings-calculator', label: 'automation savings calculator' }];
const agents = [{ href: '/guides/ai-agent-development-cost-india', label: 'guide to AI agent development cost in India' }];
const calling = [{ href: '/guides/ai-voice-agent-cost-india', label: 'guide to AI voice agent cost in India' }, { href: '/tools/ai-calling-cost-calculator', label: 'AI calling cost calculator' }];
const COST: Record<string, { href: string; label: string }[]> = {
  'n8n-automation-services': [{ href: '/guides/n8n-automation-cost-india', label: 'guide to n8n automation cost in India' }, automation[1]],
  'ai-agent-development': agents, 'multi-agent-system-development': agents, 'ai-automation-agency-mumbai': [automation[0], calling[1]], 'ai-automation-agency-bangalore': [...agents, automation[0]],
  'ai-voice-agent-development': calling, 'ai-calling-software': calling, 'ai-receptionist': calling, 'ai-calling-crm-for-bpo': calling,
  'bpo-crm-software': [{ href: '/tools/call-centre-software-india', label: 'call centre software price list' }, { href: '/guides/ai-call-qa-cost-india', label: 'guide to AI call QA cost in India' }],
  'custom-crm-development': [{ href: '/tools/automation-savings-calculator', label: 'automation savings calculator' }],
  'whatsapp-chatbot-development': [{ href: '/guides/whatsapp-chatbot-cost-india', label: 'guide to WhatsApp chatbot cost in India' }, { href: '/tools/whatsapp-api-cost-calculator', label: 'WhatsApp API cost calculator' }],
  'ai-chatbot-development': [{ href: '/guides/ai-chatbot-cost-india', label: 'guide to AI chatbot cost in India' }],
};
export const costOf = (slug: string) => COST[slug] || automation;
