// Free tools and the directory, shown at /tools/<slug>. Copy rules: CLIENT.md in aperture-growth. No Aperture Studio
// price anywhere; every outside number comes from lib/resources/rates.ts with its source.
import { VOICE_CHECKED, VOICE_RATES, WA_CHECKED, WA_SOURCE, WA_RATES, WA_FREE_SERVICE } from './rates';

export type Faq = { q: string; a: string };
export type Tool = {
  slug: string; wave: number; kind: 'calculator' | 'directory';
  name: string;            // short name for menus
  blurb: string;           // one line for the hub card
  title: string;           // <title>
  h1: string;
  description: string;
  answer: string;          // first paragraph, answer first
  method: string[];        // how the numbers work
  sources?: { label: string; url: string }[];
  faqs: Faq[];
  related: { label: string; href: string }[];
};

const voiceSources = [...new Map(VOICE_RATES.map((r) => [r.source, { label: `${r.name} pricing`, url: r.source }])).values()];

export const TOOLS: Tool[] = [
  {
    slug: 'ai-calling-cost-calculator', wave: 1, kind: 'calculator',
    name: 'AI calling cost calculator',
    blurb: 'Monthly AI calling cost from your call volume, compared across six published per-minute rates.',
    title: 'AI Calling Cost Calculator for India: Monthly Cost by Provider',
    h1: 'AI calling cost calculator',
    description: 'Work out what AI calling would cost each month in India. Enter your call volume and call length and compare the per-minute rates Sarvam AI, Tabbly, Edesy, Bolna and Ringg AI publish.',
    answer: `AI calling in India is usually billed per connected minute, so the monthly cost is your connected calls, times the average call length, times the rate. The rates in this calculator are the ones each provider publishes on its own pricing page, checked in ${VOICE_CHECKED}: from ₹3 a minute (Sarvam AI Business) to ₹6 a minute (Ringg AI).`,
    method: [
      'Monthly cost = connected calls × average connected minutes per call × (per-minute rate + any separate telephony rate), with GST at 18% added if you tick the box.',
      'Count connected minutes, not dials. Providers differ on whether ringing time, voicemail and very short calls are billed, so ask before you budget.',
      'Some rates exclude the phone line and number rental. Sarvam AI, for example, lists telephony at ₹0.20 per 30-second pulse and ₹59 per number per 30 days on top of its rate. Enter a separate telephony rate where that applies.',
      'Integration with your CRM or dialer, and the work of writing the call flow, are usually a separate one-time cost and are not in this figure.',
    ],
    sources: voiceSources,
    faqs: [
      { q: 'How much does AI calling cost per minute in India?', a: `Published rupee rates checked in ${VOICE_CHECKED} run from ₹3 a minute (Sarvam AI Business, excluding GST and telephony) to ₹6 per connected minute (Ringg AI), with Edesy from ₹4, Tabbly ₹4.5 and Bolna from ₹5.52 on pay as you go.` },
      { q: 'How many minutes does an AI calling campaign use?', a: 'Multiply the calls that connect by the average length of a connected call. A campaign of 3,000 connected calls averaging 2 minutes uses 6,000 minutes. Your own call logs give the most reliable average.' },
      { q: 'Is the cheapest rate the cheapest option?', a: 'Not always. A low rate that excludes telephony, numbers and GST can cost more than a higher rate that includes them. Compare the full monthly figure.' },
      { q: 'Does Aperture Studio charge per minute?', a: 'Aperture Studio builds custom voice agents and quotes build, hosting and AI usage as separate numbers after a short scoping call, so they can be compared with a platform rate.' },
    ],
    related: [
      { label: 'AI voice agent cost in India: per-minute prices', href: '/guides/ai-voice-agent-cost-india' },
      { label: 'AI calling against your team’s cost', href: '/tools/ai-vs-human-calling-cost' },
      { label: 'AI voice agent development', href: '/services/ai-voice-agent-development' },
    ],
  },
  {
    slug: 'ai-vs-human-calling-cost', wave: 1, kind: 'calculator',
    name: 'AI against human calling cost',
    blurb: 'What a minute of your team’s talk time costs, against a published AI calling rate.',
    title: 'AI vs Human Calling Cost Calculator for Call Centres and Sales Teams',
    h1: 'AI against human calling cost',
    description: 'Compare what your calling team costs per talk minute with a published AI calling rate. Enter your own team size, cost and talk time to see the monthly difference for the share of calls you would move to AI.',
    answer: 'To compare AI calling with your own team, work out what one minute of your team’s talk time costs, then price the minutes you would move to AI at a published per-minute rate. This calculator does both from your own figures; nothing about your team is assumed.',
    method: [
      'Team cost per talk minute = agents × monthly cost per agent ÷ (agents × talk minutes per agent per day × working days).',
      'Minutes moved to AI = your team’s monthly talk minutes × the share you enter. AI cost = those minutes × the per-minute rate.',
      'Both sides are compared before GST. Phone line charges apply to people and AI alike and are left out; check whether your provider bills telephony separately.',
      'Use the full monthly cost of an agent, not salary alone: seat, software licences, supervision, quality review and attrition all belong in it.',
      'Start the share with repeatable calls. The AI hands over to your team when a call needs judgement, negotiation or a complaint resolved, so people spend their time on those.',
    ],
    sources: voiceSources,
    faqs: [
      { q: 'Can AI replace a calling team?', a: 'In practice it takes over repeatable calls, such as first contact with new leads, reminders, confirmations and simple status questions, and passes the rest to people. In the BPO platform Aperture Studio built for Calling 24o7, AI calling runs on approved workflows and transfers the call to a person whenever it needs one.' },
      { q: 'What share of calls can an AI agent handle?', a: 'It depends on the call. Start with one campaign where the script is predictable, run a pilot, and measure the share that completes without a transfer before you plan around a number.' },
      { q: 'What does a talk minute cost a call centre in India?', a: 'It varies with salary, location, shift pattern and overhead, which is why this calculator asks for your own figures rather than assuming one.' },
    ],
    related: [
      { label: 'AI calling cost calculator', href: '/tools/ai-calling-cost-calculator' },
      { label: 'AI calling and CRM for BPOs', href: '/services/ai-calling-crm-for-bpo' },
      { label: 'Calling 24o7 case study', href: '/work/calling-24o7' },
    ],
  },
  {
    slug: 'whatsapp-api-cost-calculator', wave: 1, kind: 'calculator',
    name: 'WhatsApp API cost calculator',
    blurb: 'Meta’s message charges in India by category, after the free service allowance.',
    title: 'WhatsApp Business API Cost Calculator for India (Meta Rates in ₹)',
    h1: 'WhatsApp Business API cost calculator',
    description: `Estimate Meta's WhatsApp Business Platform charges in India by message type: marketing ₹${WA_RATES.marketing}, utility and authentication ₹${WA_RATES.utility}, service ₹${WA_RATES.service} after the free allowance. Rates checked ${WA_CHECKED}.`,
    answer: `Meta charges WhatsApp Business Platform messages in India per delivered message, by category. As checked on ${WA_CHECKED}, Meta’s rate calculator shows ₹${WA_RATES.marketing} per marketing message and ₹${WA_RATES.utility} each for utility, authentication and service messages, with the first ${WA_FREE_SERVICE.toLocaleString('en-IN')} service messages a month free on each business number. Platform fees from providers such as WATI or AiSensy come on top.`,
    method: [
      'Charge = messages in each category × Meta’s rate for that category. Service messages are charged only after the free allowance for each number.',
      'Marketing covers offers, announcements and reminders to buy. Utility covers updates on something the customer already did, such as an order, booking or payment. Authentication covers one-time codes. Service covers replies to a customer who wrote to you.',
      'Messages customers send you are not charged. Volume tiers can lower utility and authentication rates for large senders.',
      'Platforms that resell WhatsApp access may charge their own per-message rate instead of Meta’s, and add a monthly plan fee. Check both before comparing.',
    ],
    sources: [{ label: 'Meta WhatsApp Business Platform pricing, India', url: WA_SOURCE }],
    faqs: [
      { q: 'What does a WhatsApp marketing message cost in India?', a: `₹${WA_RATES.marketing} per delivered message on Meta’s rate card, as checked on ${WA_CHECKED}. A platform may charge more if it resells messages at its own rate.` },
      { q: 'Are WhatsApp service messages free?', a: `Each business number gets ${WA_FREE_SERVICE.toLocaleString('en-IN')} free service messages a month according to Meta’s rates checked on ${WA_CHECKED}. After that they cost ₹${WA_RATES.service} each.` },
      { q: 'What is the difference between a utility and a marketing message?', a: 'A utility message updates the customer on something they started, such as an order confirmation or a payment reminder. Anything that promotes a product or offer is marketing, and Meta can recategorise a template that mixes the two.' },
      { q: 'Does this include the platform fee?', a: 'No. This is Meta’s charge only. Add the monthly plan of the platform you use, or the hosting cost of a custom build.' },
    ],
    related: [
      { label: 'WhatsApp chatbot cost in India', href: '/guides/whatsapp-chatbot-cost-india' },
      { label: 'WhatsApp chatbot development', href: '/services/whatsapp-chatbot-development' },
      { label: 'Best WhatsApp chatbot providers in India', href: 'https://apertureautomates.com/best-whatsapp-chatbot-providers-india' },
    ],
  },
  {
    slug: 'automation-savings-calculator', wave: 1, kind: 'calculator',
    name: 'Automation savings calculator',
    blurb: 'Hours and rupees a repeated task costs each month, and what automating it returns.',
    title: 'Automation Savings Calculator: Hours and Money a Task Costs Each Month',
    h1: 'Automation savings calculator',
    description: 'Work out how many hours a repeated task takes each month, what that time costs, and how much of it automation would return. Uses only the figures you enter.',
    answer: 'A repeated task costs its minutes, times how often it is done, times the cost of the person doing it. This calculator turns those three figures into hours and rupees a month, then applies the share of the work you expect automation to take over, so you can judge whether a build is worth it before asking anyone for a quote.',
    method: [
      'Hours a month = minutes per task × times per week × 52 ÷ 12 ÷ 60.',
      'Hours returned = hours a month × the share automation would take over. Value = hours returned × the cost of an hour of that person’s time.',
      'Leave room for checks. Most automations still pass exceptions and approvals to a person, so a share between 50% and 80% is a cautious starting point for well-defined tasks.',
      'Compare the yearly value with the one-time build cost and the monthly running cost of the automation.',
    ],
    faqs: [
      { q: 'Which tasks are worth automating first?', a: 'Tasks that happen many times a week, follow the same steps each time and move information between tools you already use, such as copying leads into a CRM, sending reminders or preparing a daily report.' },
      { q: 'How long does a business automation take to build?', a: 'Aperture Studio typically ships automations in 2 to 3 days and confirms the timeline after a short scoping call.' },
      { q: 'What should go into the hourly cost?', a: 'The person’s monthly cost to the business divided by the hours they work in a month. Use the cost of whoever actually does the task today.' },
    ],
    related: [
      { label: 'What AI automation costs in India', href: '/guides/ai-automation-cost-india' },
      { label: 'AI automation services', href: '/services/ai-automation-agency-india' },
      { label: 'n8n automation services', href: '/services/n8n-automation-services' },
    ],
  },
  {
    slug: 'voice-ai-companies-india', wave: 1, kind: 'directory',
    name: 'Voice AI companies in India',
    blurb: '19 voice AI, AI calling and call centre software companies, with a source for every fact.',
    title: 'Voice AI and AI Calling Companies in India: Directory',
    h1: 'Voice AI and AI calling companies in India',
    description: 'A directory of voice AI, AI calling and call centre software companies serving Indian businesses, with what each one offers, languages and published pricing where the company states it, and a source link for every entry.',
    answer: 'This directory lists the companies Aperture Studio has researched for its guides to voice AI and AI calling in India. Each entry says what the company offers and, where the company publishes them, its languages and prices, with a link to the page the facts came from. It is a reference list, not a ranking.',
    method: [
      'Every fact comes from the company’s own website or its public directory profile, and the source is linked on each entry.',
      'Prices appear only where the company publishes them, as written on its page and as of the date the guide was checked.',
      'Aperture Studio is included as one of the companies, because it builds custom voice agents. It is marked as the publisher.',
      'To correct an entry or ask for a company to be added, email info@aperturecm.in with the page that states the fact.',
    ],
    faqs: [
      { q: 'Which companies offer AI calling in India?', a: 'Platforms such as Sarvam AI, Bolna, Ringg AI, Tabbly and Edesy sell AI voice agents by the minute, cloud telephony companies such as Exotel and Knowlarity provide the phone side, and builders such as Aperture Studio make custom voice agents. The directory lists each with its source.' },
      { q: 'How is this directory different from a “best of” list?', a: 'It is unranked. It records what each company states about itself, so you can shortlist by language, price and type of offer before reading the guides that compare them.' },
      { q: 'How often is it updated?', a: 'Entries are rechecked when the guide they come from is rechecked, and the date is shown on each entry’s source guide.' },
    ],
    related: [
      { label: 'Best AI voice agents in India', href: '/guides/best-ai-voice-agents-india' },
      { label: 'AI calling cost calculator', href: '/tools/ai-calling-cost-calculator' },
      { label: 'Custom AI calling agent or a platform', href: '/guides/custom-ai-calling-agent-vs-platform-india' },
    ],
  },
];

export const toolBySlug = (slug: string) => TOOLS.find((t) => t.slug === slug);
