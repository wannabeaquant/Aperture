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
  example?: { h: string; p: string[] }; // a worked example with the arithmetic written out
  faqs: Faq[];
  related: { label: string; href: string }[];
};

const voiceSources = [...new Map(VOICE_RATES.map((r) => [r.source, { label: `${r.name} pricing`, url: r.source }])).values()];

export const TOOLS: Tool[] = [
  {
    slug: 'ai-calling-cost-calculator', wave: 1, kind: 'calculator',
    name: 'AI calling cost calculator',
    blurb: 'Monthly AI calling cost from your call volume, compared across seven published per-minute rates.',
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
    example: { h: 'Worked example: 3,000 connected calls', p: [
      '3,000 connected calls averaging 2 minutes use 6,000 minutes. At ₹3.5 a minute that is ₹21,000, or ₹24,780 with 18% GST. At ₹4.6 it is ₹27,600, and at ₹6 it is ₹36,000, both before GST.',
      'The ₹3.5 rate is Sarvam AI’s pay as you go price, which excludes telephony. At the listed ₹0.20 per 30-second pulse, the phone line adds about ₹2,400 on 6,000 minutes, before number rental and GST.',
    ] },
    faqs: [
      { q: 'How much does AI calling cost per minute in India?', a: `Published rupee rates checked in ${VOICE_CHECKED} run from ₹3 a minute (Sarvam AI Business, excluding GST and telephony) to ₹6 per connected minute (Ringg AI), with Bolna from ₹3.68, Edesy from ₹4 and Tabbly about ₹4.6 on pay as you go.` },
      { q: 'How many minutes does an AI calling campaign use?', a: 'Multiply the calls that connect by the average length of a connected call. A campaign of 3,000 connected calls averaging 2 minutes uses 6,000 minutes. Your own call logs give the most reliable average.' },
      { q: 'Is the cheapest rate the cheapest option?', a: 'Not always. A low rate that excludes telephony, numbers and GST can cost more than a higher rate that includes them. Compare the full monthly figure.' },
      { q: 'Does Aperture Studio charge per minute?', a: 'Yes. Our calling rates start from ₹2 a minute, depending on call volume and languages. We quote build, hosting and AI usage as separate numbers after a short scoping call, so they can be compared with a platform rate.' },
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
    example: { h: 'Worked example: a 20-agent team', p: [
      'Take 20 agents at ₹30,000 each, talking 180 minutes a day for 26 days. The team costs ₹6,00,000 a month for 93,600 talk minutes, about ₹6.41 a minute.',
      'Moving 40% of those minutes, 37,440, to AI at ₹3.5 a minute costs ₹1,31,040. The same minutes cost ₹2,40,000 of team time. The difference is ₹1,08,960 a month, and it is realised only if that time is used elsewhere or the team is smaller.',
    ] },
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
    example: { h: 'Worked example: 12,000 messages', p: [
      '5,000 marketing messages cost ₹4,315.50. 3,000 utility messages cost ₹345. Of 4,000 service messages on one number, 1,000 are free and 3,000 cost ₹345. Meta’s charges come to ₹5,005.50 before tax and platform fees.',
    ] },
    faqs: [
      { q: 'What does a WhatsApp marketing message cost in India?', a: `₹${WA_RATES.marketing} per delivered message on Meta’s rate card, as checked on ${WA_CHECKED}. A platform may charge more if it resells messages at its own rate.` },
      { q: 'Are WhatsApp service messages free?', a: `Each business number gets ${WA_FREE_SERVICE.toLocaleString('en-IN')} free service messages a month according to Meta’s rates checked on ${WA_CHECKED}. After that they cost ₹${WA_RATES.service} each.` },
      { q: 'What is the difference between a utility and a marketing message?', a: 'A utility message updates the customer on something they started, such as an order confirmation or a payment reminder. Anything that promotes a product or offer is marketing, and Meta can recategorise a template that mixes the two.' },
      { q: 'Does this include the platform fee?', a: 'No. This is Meta’s charge only. Add the monthly plan of the platform you use, or the hosting cost of a custom build.' },
    ],
    related: [
      { label: 'WATI, AiSensy, Interakt and Gallabox pricing', href: '/guides/wati-vs-aisensy-vs-interakt-vs-gallabox' },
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
    example: { h: 'Worked example: a 10-minute task', p: [
      'A 10-minute task done 100 times a week takes about 72 hours a month. If automation takes over 70%, about 51 hours are returned. At ₹300 an hour that is about ₹15,167 a month, or ₹1,82,000 a year.',
    ] },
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
    slug: 'cod-rto-cost-calculator', wave: 1, kind: 'calculator',
    name: 'COD return cost calculator',
    blurb: 'What returned cash on delivery orders cost each month, and what confirming orders would save.',
    title: 'COD RTO Cost Calculator: What Returned Cash on Delivery Orders Cost',
    h1: 'COD return (RTO) cost calculator',
    description: 'Work out what returned cash on delivery orders cost your store each month, and compare the saving from confirming orders by WhatsApp or an AI call with what the confirmations cost.',
    answer: 'The monthly cost of return to origin is your cash on delivery orders, times the share that come back, times what one return costs you. Confirming orders before dispatch is worth doing when the returns it prevents cost more than the messages or calls. This calculator works out both from your own figures.',
    method: [
      'Returns = orders × share paid cash on delivery × share returned to origin.',
      'Saving = returns × the share you expect confirmation to prevent × the cost of one return, minus the charge for confirming every cash on delivery order.',
      'The WhatsApp option counts one utility message per order at Meta’s rate for India. A platform fee, if you use one, is extra.',
      'The call option counts every order at the call length you enter and Sarvam AI’s pay as you go rate, before GST and telephony.',
      'The prevented share is your assumption. Confirm half of your orders for two weeks, leave the other half, and compare the return rates.',
    ],
    sources: [{ label: 'Meta WhatsApp Business Platform pricing, India', url: WA_SOURCE }, voiceSources[0]],
    example: { h: 'Worked example: 3,000 orders a month', p: [
      'With 60% paid cash on delivery and 25% of those returned, 450 parcels come back. At ₹150 each they cost ₹67,500.',
      'If confirmation prevents one return in five, 90 returns and ₹13,500 are saved. Confirming all 1,800 cash orders by WhatsApp costs ₹207 in Meta charges. Calling each for one minute at ₹3.5 costs ₹6,300.',
    ] },
    faqs: [
      { q: 'What is RTO in ecommerce?', a: 'Return to origin: an order that could not be delivered and is shipped back to the seller. With cash on delivery the buyer has paid nothing up front, so the seller carries the shipping cost both ways when a parcel is refused or missed.' },
      { q: 'How can I reduce COD returns?', a: 'Common steps are confirming the order and address before dispatch, sending delivery updates, offering a reason to prepay, and checking repeat refusals before accepting another cash order.' },
      { q: 'Is a WhatsApp message or a call better for confirming orders?', a: 'A message costs less and suits most orders. A call reaches buyers who do not reply. A store can message first and call only the orders that stay unconfirmed.' },
    ],
    related: [
      { label: 'WhatsApp API cost calculator', href: '/tools/whatsapp-api-cost-calculator' },
      { label: 'AI calling cost calculator', href: '/tools/ai-calling-cost-calculator' },
      { label: 'WhatsApp chatbot development', href: '/services/whatsapp-chatbot-development' },
    ],
  },
  {
    slug: 'missed-call-cost-calculator', wave: 1, kind: 'calculator',
    name: 'Missed call cost calculator',
    blurb: 'Revenue lost to calls that are missed and never returned, from your own figures.',
    title: 'Missed Call Cost Calculator: Revenue Lost to Unanswered Calls',
    h1: 'Missed call cost calculator',
    description: 'Work out how much revenue unanswered calls cost your business each month and year, from your missed calls, how many are new enquiries and what a customer is worth.',
    answer: 'A missed call costs you money when it was a new enquiry and you never reach that person again. Multiply those enquiries by the share that normally buy and by what a customer is worth. This calculator does that from your own numbers.',
    method: [
      'Missed calls a month = missed calls a week × 52 ÷ 12.',
      'Enquiries lost = missed calls × share that are new enquiries × share you never reach again.',
      'Revenue lost = enquiries lost × share that become customers × value of one customer.',
      'Use the value of the first sale for a cautious figure, or the value over a customer’s lifetime if you have measured it.',
    ],
    example: { h: 'Worked example: 50 missed calls a week', p: [
      '50 a week is about 217 a month. If 60% are new enquiries and half are never reached again, 65 enquiries are lost. If one in five would have bought at ₹5,000, that is 13 customers and ₹65,000 a month.',
    ] },
    faqs: [
      { q: 'How do I find out how many calls we miss?', a: 'Cloud telephony and IVR services report unanswered calls by hour and day. Without one, check the call log on each business number for a week, including calls outside office hours.' },
      { q: 'What can answer calls when the team is busy?', a: 'A call-back process, an answering service, or an AI voice agent that answers, takes the details and passes the enquiry to your team.' },
      { q: 'Does Aperture Studio build AI call answering?', a: 'Yes. For LiveDelite Interiors it built one AI system that answers Instagram DMs, WhatsApp and inbound calls, with every lead in one list.' },
    ],
    related: [
      { label: 'AI receptionist', href: '/services/ai-receptionist' },
      { label: 'AI calling cost calculator', href: '/tools/ai-calling-cost-calculator' },
      { label: 'LiveDelite Interiors case study', href: '/work/livedelite-interiors' },
    ],
  },
  {
    slug: 'telecaller-dialling-time-calculator', wave: 1, kind: 'calculator',
    name: 'Dialling time calculator',
    blurb: 'Agent hours and cost spent each month on dials nobody answers.',
    title: 'Telecaller Dialling Time Calculator: Hours Lost to Unanswered Calls',
    h1: 'Telecaller dialling time calculator',
    description: 'Work out how much of your calling team’s day goes into dials that never connect, in minutes per agent, team hours a month and rupees.',
    answer: 'Time lost to unanswered dials is the number of dials that do not connect, times the seconds each one takes. Enter your dialer figures to see it per agent per day, across the team each month, and as a share of salary cost.',
    method: [
      'Unanswered minutes per agent per day = dials × (1 − connect rate) × seconds per unanswered dial ÷ 60.',
      'Team hours a month = those minutes × agents × working days ÷ 60.',
      'Cost = share of the working day spent on unanswered dials × agents × monthly cost per agent.',
      'A predictive or progressive dialer reduces this time by dialling ahead of agents. Outbound calling in India must also follow TRAI rules on consent, registration and numbering.',
    ],
    example: { h: 'Worked example: 10 agents', p: [
      'At 150 dials a day and a 35% connect rate, each agent makes about 98 dials that do not connect. At 40 seconds each that is 65 minutes a day, about 13.5% of an 8-hour day.',
      'Across 10 agents and 26 days it is about 282 hours a month, or about ₹33,854 of salary cost at ₹25,000 per agent.',
    ] },
    faqs: [
      { q: 'What is a good connect rate for outbound calling?', a: 'It depends on the list, the calling number, the time of day and the purpose of the call, so compare against your own past campaigns.' },
      { q: 'How can telecallers spend less time on unanswered calls?', a: 'Use a dialer that connects an agent only when someone answers, call at the times your list picks up, stop retrying numbers that never answer, and let an AI agent handle first contact so people take the conversations.' },
    ],
    related: [
      { label: 'Best call centre software in India', href: '/guides/best-call-center-software-india' },
      { label: 'Call quality review calculator', href: '/tools/call-quality-coverage-calculator' },
      { label: 'AI calling software', href: '/services/ai-calling-software' },
    ],
  },
  {
    slug: 'call-quality-coverage-calculator', wave: 1, kind: 'calculator',
    name: 'Call quality review calculator',
    blurb: 'How many calls your quality team reviews, and what scoring all of them would take.',
    title: 'Call QA Coverage Calculator: Reviewers Needed to Score Every Call',
    h1: 'Call quality review calculator',
    description: 'Work out how many calls your quality team reviews each month, how many nobody hears, and how many reviewers scoring every call by hand would need.',
    answer: 'Manual call review coverage is limited by reviewer hours: each call takes its listening and scoring time. This calculator shows how many calls are reviewed at your current share, how many are not, and the people it would take to review them all by hand.',
    method: [
      'Calls reviewed = connected calls × share reviewed.',
      'Hours to score every call = connected calls × minutes to listen and score ÷ 60.',
      'Reviewers needed = those hours ÷ review hours per reviewer a month.',
      'Automated quality review scores transcripts and sends flagged calls to a person. Its software and transcription cost is not in these figures, so compare vendor quotes against the reviewer cost shown.',
    ],
    example: { h: 'Worked example: 20,000 calls a month', p: [
      'Reviewing 2% means 400 calls are scored and 19,600 are not. At 10 minutes a call, scoring everything would take about 3,333 hours, which is 20.8 reviewers working 160 hours each, or about ₹7.29 lakh a month at ₹35,000 each.',
    ] },
    faqs: [
      { q: 'How many calls should a call centre review?', a: 'There is no single standard. Review enough of each agent’s calls to coach them fairly, and every call that carries a compliance or refund risk.' },
      { q: 'Can AI review every call?', a: 'Software can transcribe and score all calls against a checklist. People should check a sample of those scores and handle disputes, because transcription errors affect results, particularly with mixed languages.' },
      { q: 'Has Aperture Studio built call quality review?', a: 'Yes. The platform it built for Calling 24o7 includes quality review linked to evidence from the call, alongside calling, CRM and client reporting.' },
    ],
    related: [
      { label: 'AI call QA cost per agent in India', href: '/guides/ai-call-qa-cost-india' },
      { label: 'BPO CRM software', href: '/services/bpo-crm-software' },
      { label: 'Calling 24o7 case study', href: '/work/calling-24o7' },
      { label: 'Dialling time calculator', href: '/tools/telecaller-dialling-time-calculator' },
    ],
  },
  {
    slug: 'self-hosted-voice-ai-cost-calculator', wave: 1, kind: 'calculator',
    name: 'Self-hosted voice AI calculator',
    blurb: 'The monthly minutes at which running your own voice AI costs less than a per-minute platform.',
    title: 'Self-Hosted Voice AI vs Per-Minute Platform: Break-Even Calculator',
    h1: 'Self-hosted voice AI break-even calculator',
    description: 'Compare a per-minute voice AI platform with running voice AI on your own servers: monthly cost of each, the break-even volume and the months needed to recover the build.',
    answer: 'Self-hosted voice AI costs less to run only above a certain volume: the fixed monthly cost of your servers and upkeep, divided by what you save on each minute. This calculator finds that point and how long a build would take to pay back.',
    method: [
      'Platform cost = minutes × per-minute rate. Self-hosted cost = fixed monthly cost + minutes × self-hosted cost per minute.',
      'Break-even minutes = fixed monthly cost ÷ (platform rate − self-hosted cost per minute).',
      'Months to recover the build = one-time cost ÷ monthly difference.',
      'Rates are compared before GST. Concurrency matters too: size the servers for your busiest hour, not the monthly average.',
    ],
    sources: voiceSources,
    example: { h: 'Worked example: 1,00,000 minutes a month', p: [
      'A platform at ₹3.5 a minute costs ₹3,50,000. With an assumed ₹1,50,000 fixed cost and ₹1 a minute, self-hosting costs ₹2,50,000. Running costs are equal at 60,000 minutes, and an assumed ₹6,00,000 build is recovered in 6 months.',
    ] },
    faqs: [
      { q: 'When is self-hosting voice AI worth it?', a: 'When volume is high and steady enough to pass the break-even point with room to spare, or when call audio and data have to stay on infrastructure you control.' },
      { q: 'What is often left out of a self-hosting estimate?', a: 'The people who keep it running: model updates, monitoring, latency problems and failures during calling hours.' },
    ],
    related: [
      { label: 'Self-hosted voice AI in India', href: '/guides/self-hosted-voice-ai-india' },
      { label: 'AI calling cost calculator', href: '/tools/ai-calling-cost-calculator' },
      { label: 'AI voice agent development', href: '/services/ai-voice-agent-development' },
    ],
  },
  {
    slug: 'voice-ai-companies-india', wave: 1, kind: 'directory',
    name: 'Voice AI companies in India',
    blurb: '19 voice AI, AI calling and call centre software companies, with a source for every fact.',
    title: 'Top Voice AI and AI Calling Companies in India: Directory',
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
  {
    slug: 'whatsapp-api-providers-india', wave: 1, kind: 'directory',
    name: 'WhatsApp API providers in India',
    blurb: 'WhatsApp platforms and chatbot builders, with published plan prices and a source for each.',
    title: 'WhatsApp Business API Providers in India: Directory with Prices',
    h1: 'WhatsApp Business API providers in India',
    description: 'A directory of WhatsApp Business API platforms and chatbot builders for Indian businesses, including AiSensy, WATI, Interakt, Gallabox and Gupshup, with published prices and a source link for every entry.',
    answer: 'Businesses in India can use the WhatsApp Business API through a platform with a monthly plan, a usage-billed provider or a custom build. This directory lists the companies Aperture Studio has researched, what each offers and the prices each publishes. Meta’s message charges apply on top of a platform fee. It is a reference list, not a ranking.',
    method: [
      'Every fact comes from the company’s own website or its public directory profile, and the source is linked on each entry.',
      'Prices appear only where the company publishes them, as written on its page and as of the date the guide was checked.',
      'Aperture Studio is included as one of the companies, because it builds this kind of software. It is marked as the publisher.',
      'To correct an entry or ask for a company to be added, email info@aperturecm.in with the page that states the fact.',
    ],
    faqs: [
      { q: 'How much do WhatsApp API providers charge in India?', a: 'On pages checked on 1 December 2026: AiSensy Basic ₹1,500 a month, WATI Growth ₹2,699 a month billed quarterly, Interakt Growth ₹2,799 a month plus taxes, and Gallabox Basic ₹2,999 a month billed quarterly. Message charges are extra.' },
      { q: 'Is there a WhatsApp API provider with no monthly fee?', a: 'Gupshup’s pricing page shows a pay-as-you-go plan with a ₹0 monthly platform fee plus message charges and GST. Confirm with them, because its page questions also mention a monthly fee.' },
      { q: 'What do I need to check before choosing a provider?', a: 'The plan fee, the rate per message compared with Meta’s own, add-on charges for chatbot or AI features, how many team members are included and whether it connects to your CRM or store.' },
    ],
    related: [
      { label: 'WhatsApp API cost calculator', href: '/tools/whatsapp-api-cost-calculator' },
      { label: 'WATI, AiSensy, Interakt and Gallabox pricing', href: '/guides/wati-vs-aisensy-vs-interakt-vs-gallabox' },
      { label: 'WhatsApp chatbot price in India', href: '/guides/whatsapp-chatbot-cost-india' },
      { label: 'WhatsApp chatbot development', href: '/services/whatsapp-chatbot-development' },
    ],
  },
  {
    slug: 'call-centre-software-india', wave: 1, kind: 'directory',
    name: 'Call centre software in India',
    blurb: 'Dialer, cloud telephony and call quality software, with a source for every fact.',
    title: 'Call Centre Software Companies in India: Directory',
    h1: 'Call centre software companies in India',
    description: 'A directory of call centre, dialer, cloud telephony and call quality software for Indian teams, with what each offers, published pricing where the company states it, and a source link for every entry.',
    answer: 'Call centre software in India falls into three groups: cloud telephony and contact centre suites with dialers, sales and call quality software, and systems built for one floor. This directory lists the companies Aperture Studio has researched in each, with what they offer and any published price. It is a reference list, not a ranking.',
    method: [
      'Every fact comes from the company’s own website or its public directory profile, and the source is linked on each entry.',
      'Prices appear only where the company publishes them, as written on its page and as of the date the guide was checked.',
      'Aperture Studio is included as one of the companies, because it builds this kind of software. It is marked as the publisher.',
      'To correct an entry or ask for a company to be added, email info@aperturecm.in with the page that states the fact.',
    ],
    faqs: [
      { q: 'Which companies offer call centre software in India?', a: 'Ozonetel, Exotel, Knowlarity, Tata Tele Business Smartflo and Acefone offer cloud telephony and contact centre software, Convin and LeadSquared cover call quality and sales CRM, and builders such as Aperture Studio make custom systems.' },
      { q: 'How much does call centre software cost in India?', a: 'Acefone publishes plans from ₹1,599 per user a month with a minimum of 6 seats. For the other companies listed here, ask for a quote per seat and check what call charges are extra.' },
      { q: 'What should a BPO check before switching software?', a: 'Dialer modes, CRM and client reporting, quality review, how data and recordings move across, and whether you can migrate one campaign first.' },
    ],
    related: [
      { label: 'Best call centre and BPO software in India', href: '/guides/best-call-center-software-india' },
      { label: 'Dialling time calculator', href: '/tools/telecaller-dialling-time-calculator' },
      { label: 'BPO CRM software', href: '/services/bpo-crm-software' },
    ],
  },
];

export const toolBySlug = (slug: string) => TOOLS.find((t) => t.slug === slug);
