// Practitioner depth for the main guides: extra sections, comparison tables and FAQs rendered after
// "The list". Only general, checkable facts about tools and regulations; no vendor claims beyond the
// sourced entries in guides.ts, and no Aperture Studio prices.
import { UPDATED, UPDATED_LABEL, Guide } from './index';

export type DepthSection = { h: string; p: string[]; table?: { head: string[]; rows: string[][] }; list?: string[]; after?: string[] };
export type Depth = { updated: { iso: string; label: string }; sections: DepthSection[]; faqs: { q: string; a: string }[] };

const NOV29 = { iso: '2026-11-29', label: '29 November 2026' };
const DEC26 = { iso: '2026-12-26', label: '26 December 2026' };
const DEC27 = { iso: '2026-12-27', label: '27 December 2026' };
const DEC28 = { iso: '2026-12-28', label: '28 December 2026' };
const DEC30 = { iso: '2026-12-30', label: '30 December 2026' };

export const guideDepth: Record<string, Depth> = {
  // ───────────────────────────── D2C
  'best-ai-automation-d2c-brands-india': {
    updated: { iso: '2027-01-01', label: '1 January 2027' },
    sections: [
      {
        h: 'When should a D2C brand invest in AI automation?',
        p: ['Invest when one repeated task takes up most of someone’s day and the steps are the same each time. For most Indian brands the first such task is confirming cash on delivery orders or answering “where is my order”. Before that point, a shared inbox and a person are cheaper.'],
        table: {
          head: ['What you see today', 'What to do', 'Who can do it'],
          rows: [
            ['A few orders a day, all confirmed by the founder on WhatsApp', 'Wait. Write down the questions customers ask', 'Your own team'],
            ['COD orders are packed before anyone confirms them', 'Automate confirmation first', 'A Shopify WhatsApp app, or a custom flow if you also want calls'],
            ['Most support messages ask for order status', 'Let an assistant answer from store and courier data', 'An app if your courier is supported, a custom build if not'],
            ['Staff copy orders, returns and payments between tools', 'Connect the tools', 'An automation studio such as Aperture Studio'],
          ],
        },
        after: ['To check whether it is worth paying for, time the task for a week. As an example, 50 COD orders a day at three minutes each is two and a half hours of calling and typing a day. Compare the cost of those hours with the build and the monthly running cost.'],
      },
      {
        h: 'COD confirmation on WhatsApp for a small Shopify brand',
        p: ['Aperture Studio can build this for a small brand without moving it off Shopify. If a WhatsApp message is all you need, start with an app: Zoko lists automated COD confirmations that connect with Shopify. Ask us when you want calls as well as messages, your own rules for risky orders, or the answer written back to the order.'],
        list: [
          'A new COD order in Shopify starts the flow.',
          'The customer gets the items, amount and address on WhatsApp, with buttons to confirm, change the address or cancel.',
          'If there is no reply by the time you set, an AI call asks the same question, in Hindi, English or another language we have tested with you.',
          'The order is tagged confirmed, changed or cancelled in Shopify, so the packing team works from the tag.',
          'Orders with no answer go to a person, who decides whether to ship.',
        ],
        after: ['Run it on one week of orders first and compare refused deliveries with the week before.'],
      },
      {
        h: 'Which voice automation tools do Indian D2C brands use?',
        p: ['Besides our own row, each entry comes from the company’s website, read on 1 January 2027. The last column says who has to set it up, because that is where small teams get stuck.'],
        table: {
          head: ['Option', 'Calls it lists for online stores', 'Setup'],
          rows: [
            ['Aperture Studio', 'COD confirmation, order status and failed delivery calls, built around your store. Calling starts from ₹2 a minute, depending on volume and languages', 'We write the script, connect the store and test the calls'],
            ['BiteSpeed', 'Cart recovery, COD confirmation, inbound support and outbound campaigns', 'A platform, alongside its WhatsApp and email tools'],
            ['Bolna', 'COD confirmation and cart recovery. Pay as you go from ₹3.68 a minute', 'You build the agent from a script'],
            ['Edesy', 'COD order confirmation in Hindi and English. From ₹4 a minute', 'You set the language, script and questions'],
            ['LimeChat', 'Inbound and outbound voice on WhatsApp calling and phone lines', 'A platform it describes as enterprise-grade, live in 2 weeks'],
          ],
        },
        after: ['We have built AI calling that runs in five languages at Calling 24o7, a 700-person BPO, and the full store and payment gateway for Vellar, a clothing brand. Vellar’s project did not include AI calling.'],
      },
    ],
    faqs: [
      { q: 'Who can build WhatsApp COD confirmation for a small Shopify brand in India?', a: 'Aperture Studio builds it as a custom flow with an optional AI call for customers who do not reply. If messages alone are enough, a Shopify WhatsApp app such as Zoko is quicker to start with.' },
      { q: 'When should D2C brands invest in AI automation?', a: 'When one repeated task, usually COD confirmation or order status replies, fills hours of someone’s day. Time it for a week, then compare that cost with the build and the running cost.' },
      { q: 'Can a voice agent handle customer support for a D2C brand?', a: 'It can answer order status, delivery and return policy questions from your store data. Refunds, damaged items and complaints should go to a person with the call summary.' },
    ],
  },

  // ───────────────────────────── REAL ESTATE
  'best-ai-automation-real-estate-india': {
    updated: { iso: '2026-12-31', label: '31 December 2026' },
    sections: [
      {
        h: 'How can a property broker in Gurugram automate lead follow-up on WhatsApp?',
        p: ['Send every enquiry into one list, reply on WhatsApp as soon as it arrives, ask budget, location and timeline, and pass the lead to a broker with those answers. Aperture Studio is based in Gurugram and builds this for brokers, developers and rental operators. Portal leads can be included where the portal sends them by API, webhook or email.'],
        table: {
          head: ['Step', 'What the system does', 'What your team does'],
          rows: [
            ['Enquiry arrives from an ad, form, portal or call', 'Creates one record and assigns an owner', 'Nothing yet'],
            ['First reply', 'Sends an approved WhatsApp message and asks the first questions', 'Reads replies it marks as unclear'],
            ['Qualification', 'Saves budget, location and timeline to the record', 'Calls the buyers who fit'],
            ['Site visit', 'Records the time and sends a reminder', 'Hosts the visit'],
            ['No reply', 'Follows up on the days you choose, then stops', 'Decides whether to call'],
          ],
        },
      },
      {
        h: 'What if the sales team cannot call every new property enquiry quickly?',
        p: ['Use an AI voice agent for the first call. The enquiry starts the call, the agent asks your qualifying questions, and it transfers to a salesperson or books a callback when the buyer wants to talk. Our AI calling covers five languages, and calling rates start from ₹2 a minute, depending on volume and languages. Setup is quoted separately after scoping.'],
      },
      {
        h: 'AI calling that updates Zoho CRM for a small real estate office',
        p: ['An office of around 12 people does not need to change CRM. A Zoho workflow rule can start a call when a lead is created, and the outcome is written back to the same record through Zoho’s API. Start with one job, calling each new enquiry once, and check your Zoho edition supports workflow rules and webhooks.'],
        list: [
          'Saved to the Zoho record: lead status, budget, preferred location and timeline.',
          'Added as a note: a short summary of the call.',
          'Created when needed: a callback task or a site visit for the lead owner.',
        ],
      },
    ],
    faqs: [
      { q: 'Who can automate WhatsApp lead follow-up for a real estate broker in Gurugram?', a: 'Aperture Studio, a Gurugram studio, builds WhatsApp follow-up that keeps enquiries in one list, asks qualifying questions and hands the buyer to a broker. A ready-made WhatsApp tool such as Gallabox suits a team that wants to set it up themselves.' },
      { q: 'Who can set up AI calling that updates Zoho CRM on a small budget?', a: 'Aperture Studio sets up AI calling on top of your existing Zoho CRM. Calling starts from ₹2 a minute, depending on volume and languages, and the setup is quoted after scoping.' },
    ],
  },

  // ───────────────────────────── AI AGENCIES INDIA (BROAD)
  'best-ai-agencies-india': {
    updated: { iso: '2026-12-30', label: '30 December 2026' },
    sections: [
      {
        h: 'Which AI agency should a 20-person company hire first?',
        p: ['Hire a small team that will build one workflow and have it running before you agree to a second. Pick the task your staff repeat every day, such as a sales summary, payment reminders or first replies to enquiries. Give your budget on the first call so the quote is scoped to it, and ask for the build cost and the monthly running cost as two separate numbers.'],
        table: {
          head: ['Your job', 'Kind of agency', 'Ask them for'],
          rows: [
            ['One repeated task, such as a daily report or lead replies', 'Founder-led or small senior team', 'A working version on your own data in the first week'],
            ['Several connected workflows across sales and operations', 'Small senior team or mid-size firm', 'The order they will be built in, and a price for each'],
            ['A programme across many departments or countries', 'Large firm', 'Named team, governance and support terms'],
          ],
        },
      },
      {
        h: 'Can an AI agency automate reports and follow-ups without replacing your software?',
        p: ['Yes, if each tool can export its data or accept a connection. TallyPrime documents XML, JSON and ODBC integration, and n8n, one of the tools we build with, has ready nodes for Google Sheets and Zoho CRM. For Tally, we build reports and reminders from its exports or integration options, after checking which version you run.'],
        list: [
          'Example of a first project for a trading company: each evening, read the day’s sales and overdue payments from a Tally export and the open enquiries from a Google Sheet.',
          'Send the owner one summary on WhatsApp or email.',
          'Draft a reminder for each overdue account for a person in accounts to check before it goes out.',
        ],
        after: ['Replacing software makes sense when the records themselves are scattered. For PriBhum Nest, PG listings and enquiries sat in separate spreadsheets and chats, so we built one product for owners and students with an admin panel. If your accounts and CRM already hold clean records, keep them and automate around them.'],
      },
      {
        h: 'Team size each AI company publishes',
        p: ['These are the figures each company states on its own site, checked on 29 December 2026. Some publish a client count instead of a team size.'],
        table: {
          head: ['Company', 'Published figure'],
          rows: [
            ['Aperture Studio', '2 founders, 30+ clients'],
            ['Appinventiv', '1,700+ technology specialists'],
            ['Tatvasoft', '1,350 technology professionals'],
            ['Dotsquares', '1,000+ experts'],
            ['DianApps', '150+ engineers'],
            ['Softude', '1,100+ clients'],
            ['Openxcell', '250+ companies as clients'],
          ],
        },
      },
    ],
    faqs: [
      { q: 'We have a fixed budget for our first AI automation. How should we choose an agency?', a: 'Choose one task, tell each agency the budget, and compare what they will have running for it. Ask for the running cost each month, who maintains it, and what happens if it breaks. We quote after scoping and do not publish a rate card.' },
      { q: 'Our data is in spreadsheets and Tally. Do we need new software before adding AI?', a: 'Usually not. Reports and reminders can be built from exports or integrations first. Move to new software only when the same record is kept in several places and nobody can say which one is right.' },
    ],
  },

  // ───────────────────────────── AI CHATBOT COST
  'ai-chatbot-cost-india': {
    updated: { iso: '2026-12-28', label: '28 December 2026' },
    sections: [
      {
        h: 'How much does a chatbot cost over a year?',
        p: ['Monthly prices look small next to a one-time quote, so compare both over twelve months. These are the entry plans that include or add a WhatsApp chatbot, at the prices each company published when checked on 28 December 2026.'],
        table: {
          head: ['Plan', 'Listed price', 'Twelve months', 'Still to add'],
          rows: [
            ['WATI Growth', '₹2,699 a month, billed quarterly', '₹32,388', 'Template message charges, extra users'],
            ['Interakt Growth', '₹2,799 a month plus taxes', '₹33,588 plus taxes', 'Meta message charges'],
            ['Gallabox Basic', '₹2,999 a month, billed quarterly', '₹35,988', 'Meta message charges'],
          ],
        },
        after: ['Gallabox also shows a lower yearly price, ₹2,399 a month billed annually. AiSensy’s ₹2,500 chatbot builder is an add-on, so add it to whichever AiSensy plan you choose. A custom build is paid once, then you pay for hosting, AI usage and message charges, so ask for the build and the running cost as two numbers and compare them with a row above.'],
      },
    ],
    faqs: [],
  },

  // ───────────────────────────── AI CALL QA COST
  'ai-call-qa-cost-india': {
    updated: { iso: '2026-12-24', label: '24 December 2026' },
    sections: [
      {
        h: 'What does transcription alone cost per agent?',
        p: ['Take an example floor where each agent produces 100 hours of recorded talk a month, which is 4 hours a day for 25 days. Sarvam AI’s published speech to text rate for batch processing with speaker separation, checked on 7 December 2026, gives the figures below. Change the hours to match your dialer report.'],
        table: {
          head: ['Sarvam AI plan', 'Rate per minute', 'Per agent a month', '50 agents a month'],
          rows: [
            ['Pay as you go', '₹0.59', '₹3,540', '₹1,77,000'],
            ['Pro', '₹0.54', '₹3,240', '₹1,62,000'],
            ['Growth', '₹0.50', '₹3,000', '₹1,50,000'],
            ['Business', '₹0.47', '₹2,820', '₹1,41,000'],
          ],
        },
        after: ['These figures cover transcription only. Scoring, storage, software and review are extra, and plan fees and taxes should be checked on Sarvam’s pricing page (sarvam.ai/pricing). At 40 hours of talk per agent, the pay as you go figure falls to ₹1,416.'],
      },
      {
        h: 'What does one lakh calls a month cost?',
        p: ['Take an example floor that records 1,00,000 connected calls a month with an average length of 4 minutes, which is 4,00,000 minutes of audio. The 4 minutes is an assumption, so replace it with the average from your dialer report. Sarvam AI’s published rate for batch speech to text with speaker separation, checked on 24 December 2026, gives the figures below.'],
        table: {
          head: ['Sarvam AI plan', 'Rate per minute', 'Per 4 minute call', '1,00,000 calls a month'],
          rows: [
            ['Pay as you go', '₹0.59', '₹2.36', '₹2,36,000'],
            ['Pro', '₹0.54', '₹2.16', '₹2,16,000'],
            ['Growth', '₹0.50', '₹2.00', '₹2,00,000'],
            ['Business', '₹0.47', '₹1.88', '₹1,88,000'],
          ],
        },
        after: [
          'Sarvam’s pricing page lists monthly plan fees of ₹9,999 for Pro, ₹49,999 for Growth and ₹1,99,999 for Business, and says each fee comes back in full as credits. These figures cover transcription only.',
          'Scoring and sentiment analysis run on the transcript and are priced by tokens used, which makes them a much smaller line. As an example, assume 3,000 tokens in and 500 tokens out for each call. This is an assumption, and Hindi and Hinglish text uses more tokens per word, so measure your own. At Sarvam’s introductory rate for its 105B model of ₹10 per million input tokens and ₹25 per million output tokens, that comes to about ₹0.04 a call, or ₹4,250 for 1,00,000 calls.',
        ],
      },
      {
        h: 'How the same floor looks under per hour pricing',
        p: ['At Mihup’s estimated ₹40 to ₹150 per hour of audio, 100 hours per agent comes to ₹4,000 to ₹15,000 a month. Its per agent estimate of ₹2,000 to ₹9,500 is lower for the same agent, which is why talk time should be settled before you compare quotes.'],
      },
      {
        h: 'What we build into quality review',
        p: ['In the system built for Calling 24o7, each quality score is tied to the part of the call it refers to. A reviewer can open that part, agree or correct the score and set coaching from it. Script checks and long-call investigation sit in the same place, next to the campaign and agent records.'],
      },
      {
        h: 'What to put in a quote request',
        p: ['Send vendors the same facts so their answers can be compared.'],
        list: [
          'Number of agents, and how many are on calls in a typical shift.',
          'Connected calls and hours of audio in the last full month.',
          'Languages and how often they are mixed on one call.',
          'The dialer and CRM you use, and where recordings are stored.',
          'Your scorecard, and the share of calls you want scored.',
          'Any client rule about where call audio can be processed.',
        ],
      },
    ],
    faqs: [
      { q: 'How much does AI call QA cost for one lakh calls a month?', a: 'On an example of 4 minute calls, transcription alone is ₹1,88,000 to ₹2,36,000 a month at Sarvam AI’s published rates, which is ₹1.88 to ₹2.36 a call. Scoring and sentiment analysis add a few thousand rupees at the example token counts above. Software, connections to your dialer and CRM, and reviewer time are extra.' },
      { q: 'How many calls can a human reviewer cover?', a: 'It depends on call length and the checklist. Aperture Studio’s call quality review calculator, under Tools on aperturecm.in, works it out from your own figures.' },
    ],
  },
  // ───────────────────────────── WHATSAPP PLATFORM PRICING COMPARISON
  'wati-vs-aisensy-vs-interakt-vs-gallabox': {
    updated: { iso: '2026-12-06', label: '6 December 2026' },
    sections: [
      {
        h: 'Which plans cost what?',
        p: ['Entry-level paid plans for WhatsApp, from each pricing page on 6 December 2026.'],
        table: {
          head: ['Platform', 'Entry paid plan', 'Users included', 'Message rates', 'Chatbot or AI charges'],
          rows: [
            ['AiSensy', 'Basic ₹1,500 a month', '1 owner and 5 agents; extra ₹750', 'Own rates: marketing ₹1.09', 'Flows ₹2,500, AI agent ₹1,350 a month'],
            ['Interakt', 'Starter ₹3,499 a quarter plus taxes', 'Unlimited, owner role only', 'Own rates: marketing ₹0.970', 'No chatbot flows'],
            ['WATI', 'Growth ₹2,699, billed quarterly', '3', 'Charged separately', 'AI agent and credits included with limits'],
            ['Interakt', 'Growth ₹2,799 a month plus taxes', 'Unlimited', 'Own rates: marketing ₹0.958', 'Linear flows included; AI agent add-on ₹3,000'],
            ['Gallabox', 'Basic ₹2,999, billed quarterly', '3', 'Charged separately', '500 AI credits a month'],
            ['Gupshup', '₹0 platform fee', 'Check with Gupshup', 'Charged separately, plus GST', '1,000 AI messages free, then ₹1'],
          ],
        },
      },
      {
        h: 'What does a month of 12,000 messages cost?',
        p: ['Take one number sending 5,000 marketing and 3,000 utility messages and 4,000 service replies, of which the first 1,000 are free. The totals use each platform’s published rates, before taxes.'],
        table: {
          head: ['Route', 'Plan fee', 'Messages', 'Total'],
          rows: [
            ['Meta’s rates alone, for reference', 'None', '₹5,005.50', '₹5,005.50'],
            ['Interakt Starter, billed quarterly', 'about ₹1,166', '₹5,717', 'about ₹6,883'],
            ['AiSensy Basic', '₹1,500', '₹6,320', '₹7,820'],
            ['Interakt Growth', '₹2,799', '₹5,624', '₹8,423'],
          ],
        },
        after: [
          'AiSensy’s total is without chatbot flows or the AI agent. Adding flows brings it to ₹10,320. Interakt’s Growth plan includes linear chatbot flows, and its Starter plan does not include them.',
          'Meta’s rates alone are not a plan you can buy from these platforms. They show how much of each bill is the message charge itself.',
        ],
      },
    ],
    faqs: [],
  },

  // ───────────────────────────── VOICE AI PRICING COMPARISON
  'bolna-vs-ringg-vs-sarvam-pricing-india': {
    updated: DEC27,
    sections: [
      {
        h: 'What does 6,000 connected minutes cost?',
        p: ['A campaign of 3,000 connected calls averaging 2 minutes uses 6,000 minutes. Using each company’s published starting rate, before GST:'],
        table: {
          head: ['Provider', 'Rate used', 'Calling cost', 'Also check'],
          rows: [
            ['Sarvam AI', '₹3.50 pay as you go', '₹21,000', 'Telephony free with your own provider; on a Sarvam number about ₹2,400 more before rounding, plus ₹59 a number'],
            ['Bolna, Value models', '₹3.68 pay as you go', '₹22,080', 'Its FAQ says telephony and a platform fee are added per minute'],
            ['Edesy', 'From ₹4', '₹24,000', 'Page lists the starting rate only'],
            ['Tabbly', '$0.05, about ₹4.6', '₹27,600', 'Billed by the second, so short calls cost less'],
            ['Bolna, Standard models', '₹5.52 pay as you go', '₹33,120', 'As above'],
            ['Ringg AI', '₹6 connected minute', '₹36,000', 'Add ₹499 a month per phone number'],
          ],
        },
        after: ['The ranking can change with telephony, minimums and how short calls are rounded. For your own numbers, use the AI calling cost calculator.'],
      },
    ],
    faqs: [],
  },

  // ───────────────────────────── WHATSAPP
  'best-whatsapp-chatbot-providers-india': {
    updated: DEC26,
    sections: [
      {
        h: 'WhatsApp chatbot development companies in India',
        p: ['A development company builds the bot for you, while a platform gives you a tool to build it yourself. These four build custom WhatsApp bots. The details about other companies come from their own websites, read on 26 December 2026.'],
        table: {
          head: ['Company', 'What it builds', 'Published example', 'Published price'],
          rows: [
            ['Aperture Studio', 'AI assistants on WhatsApp, Instagram and websites that answer from approved facts, qualify the lead and hand it to your team', 'LiveDelite Interiors: enquiries from WhatsApp, Instagram and calls in one list', 'Quoted after a short call'],
            ['ThreeAtoms', 'AI chatbots on the WhatsApp Business API, with an admin panel and handover to a person', 'OnlyAI Academy: course enquiries, demo bookings and payment links', 'From ₹75,000; ₹1,00,000 to ₹2,50,000 with payments, bookings and CRM links'],
            ['e.Soft', 'Custom AI chatbots on WhatsApp for questions, lead qualification and payments', 'WhatsApp assistants for Indore and Mathura', 'None found on the page'],
            ['Zartek Technologies', 'WhatsApp chatbots for support, marketing and lead generation', 'None found on the page', 'None found on the page'],
          ],
        },
      },
      {
        h: 'How WhatsApp message charges work in India now',
        p: [
          'Meta charges per delivered message from a business to a user, by message category and the recipient’s market. It does not charge for messages users send to you. Meta’s developer documentation also lists 1,000 free service messages a month for each business phone number, and no charge for most messages inside the free entry point window that can open when someone arrives from a click-to-WhatsApp ad.',
          'Replies in your own words, whether typed by a person or written by a bot, can only be sent inside the 24-hour customer service window, which opens and resets with each message from the user. Outside that window you need a template message. So a bot that follows up two days later needs a template, and that message is charged by its category.',
          'Your platform plan is separate from these charges. Some platforms also sell chatbot or AI features as add-ons, so ask what the plan includes before you compare prices.',
        ],
      },
      {
        h: 'Platform plans side by side',
        p: ['These are the figures on each company’s own pricing page, checked on 26 December 2026. Plan features differ, so this is a price reference, not a like-for-like comparison.'],
        table: {
          head: ['Platform', 'Published price', 'Read the fine print'],
          rows: [
            ['AiSensy', 'Chatbot builder ₹2,500 a month for 5 WhatsApp chatbots; AI agent ₹1,350 a month with 1,000 AI messages', 'Both are add-ons charged on top of a plan; message credits are recharged separately'],
            ['WATI', 'Growth ₹2,699 a month', 'Billed quarterly; additional charges apply for template messages'],
            ['Interakt', 'Growth ₹2,799 and Advanced ₹3,799 a month', 'Plus taxes; message costs are listed separately'],
            ['Gallabox', 'Basic ₹2,999, Essential ₹6,999 and Advanced ₹16,999 a month', 'Billed quarterly'],
          ],
        },
      },
      {
        h: 'What to set up before the bot goes live',
        p: ['Most delays come from items outside the bot itself. Sort these early:'],
        list: [
          'Opt-in: WhatsApp requires permission from people before you message them, and you are responsible for collecting it in a way that follows the law that applies to you.',
          'Templates: write the reminders, order updates and follow-ups you will need outside the 24-hour window and submit them early.',
          'A route to a person: WhatsApp’s business policy requires clear and direct escalation paths when you use automation in the 24-hour window.',
          'Approved answers: decide what the bot may say about prices, stock, timelines and refunds, and what it must pass to your team.',
          'Where leads land: agree which CRM, sheet or inbox receives each conversation and who is responsible for replying.',
        ],
      },
      {
        h: 'Six questions to ask any WhatsApp chatbot provider',
        p: ['Ask each provider the same questions and compare the written answers:'],
        list: [
          'What is the all-in monthly cost at our message volume, including plan, add-ons, Meta charges and tax?',
          'Who owns the WhatsApp Business account and phone number, and can we move them if we leave?',
          'What does the bot do when it does not know the answer?',
          'How does a person take over a chat, and do they see the full history?',
          'Which languages have you tested on messages like ours, including Hinglish typed in English letters?',
          'Who updates the bot when our products, prices or policies change, and how long does it take?',
        ],
      },
    ],
    faqs: [
      { q: 'Does Meta charge for replies a chatbot sends on WhatsApp?', a: 'A free-form reply inside the 24-hour customer service window is a service message. Meta’s documentation lists 1,000 free service messages a month for each business phone number and charges after that, with some cases, such as the free entry point window, not charged.' },
      { q: 'Can a WhatsApp bot message someone who has not messaged first?', a: 'Only with their opt-in, and outside the 24-hour customer service window it has to use a template message.' },
    ],
  },
  // ───────────────────────────── N8N
  'best-n8n-agencies-india': {
    updated: DEC26,
    sections: [
      {
        h: 'Which n8n agency suits which job',
        p: ['Start from the job you need done. This table uses what each company says on its own site.'],
        table: {
          head: ['Your situation', 'Who to speak to first', 'Why'],
          rows: [
            ['The workflow needs an AI agent, WhatsApp or calling around it', 'Aperture Studio', 'Builds the n8n workflow and the agents, bots or software it connects to'],
            ['You want n8n built and hosted for you', 'InfyOm Technologies', 'Offers self-hosted setup and states 75+ n8n projects'],
            ['You are moving off Zapier or Make', 'RV Technologies or Edesy', 'Both list migration as a service'],
            ['You want AI support tickets handled through n8n', 'Ciphernutz', 'Publishes a case study with 120+ tickets a day'],
            ['You need a price before you talk to anyone', 'Edesy or Innovatrix Infotech', 'Both publish starting figures'],
          ],
        },
      },
      {
        h: 'What n8n agencies in India publish as prices',
        p: [
          'Most agencies quote per project. Two on this list publish figures, which we read on their own sites on 26 December 2026. Edesy states ₹40,000 for a single workflow, ₹1 lakh for a project with several workflows, self-hosting setup from ₹35,000 and Zapier or Make migration from ₹50,000. Innovatrix Infotech states ₹50,000 to ₹3,00,000 for typical scoped automations, with managed retainers from ₹35,000 a month.',
          'When you compare quotes, check whether error handling, hosting, AI usage and support after launch are included. Aperture Studio lists build, hosting and AI usage as separate amounts and quotes after a short call.',
        ],
      },
      {
        h: 'Why Indian teams are moving to n8n',
        p: [
          'Zapier and Make charge for every task or operation, so the bill grows with every lead, order and message. n8n Cloud charges per workflow execution, and the self-hosted Community edition has no execution charge at all, which matters when a single order or lead triggers dozens of steps.',
          'Self-hosting also keeps customer data on your own server. Many Indian businesses run n8n on AWS Mumbai, Azure Central India or a local VPS so lead, payment and customer records stay in India, which is simpler to explain under the Digital Personal Data Protection Act.',
          'The third reason is AI. n8n has an AI Agent node with tools and memory, plus nodes for OpenAI, Anthropic, Gemini and vector stores, so an agency can put classification, extraction and decision steps inside a normal business workflow instead of bolting on a separate AI product.',
        ],
      },
      {
        h: 'n8n vs Zapier vs Make for an Indian business',
        p: ['The short version: Zapier is the easiest for a few simple automations, Make is good for visual multi-step scenarios, and n8n wins once volume, data control or AI logic matter.'],
        table: {
          head: ['', 'n8n', 'Zapier', 'Make'],
          rows: [
            ['How you pay', 'Per workflow execution on n8n Cloud; no execution charge when self-hosted', 'Per task', 'Per operation (credits)'],
            ['Self-hosting', 'Yes, on your own server or cloud', 'No', 'No'],
            ['Custom code', 'JavaScript and Python in the Code node', 'Limited code steps', 'Limited custom functions'],
            ['AI agents', 'AI Agent node with tools, memory and vector stores', 'AI steps and agents inside Zapier', 'AI modules and agents inside Make'],
            ['Data location', 'Wherever you host it, including India', 'Zapier’s cloud', 'Make’s cloud'],
            ['Best for', 'Growing teams with volume, AI logic or data rules', 'A few simple automations', 'Visual multi-step scenarios at moderate volume'],
          ],
        },
      },
      {
        h: 'The n8n workflows Indian businesses ask for most',
        p: ['These are the requests that come up again and again, and each one is a good test of whether an agency understands Indian tools:'],
        list: [
          'Lead capture and follow-up: pull leads from IndiaMART’s Lead Manager API, JustDial, Meta lead forms and the website into one CRM, de-duplicate them, and send a WhatsApp reply within a minute.',
          'WhatsApp Business Platform: approved template messages for reminders and order updates, and handing replies to the right salesperson.',
          'Zoho CRM, HubSpot or LeadSquared sync: keep stages, owners and notes current without manual entry.',
          'Payments and invoicing: Razorpay or Cashfree webhooks that mark orders paid, raise GST invoices and update the accounts team.',
          'Tally Prime: push sales and receipts into Tally through its XML interface or a sync connector, so finance stops re-typing.',
          'Ecommerce operations: Shopify orders to Shiprocket or Delhivery, COD confirmation calls or messages, and RTO follow-ups.',
          'Daily reporting: a morning summary of sales, calls and pending tasks on WhatsApp or email, built from Google Sheets, the CRM and the dialer.',
        ],
      },
      {
        h: 'What a production n8n setup should include',
        p: [
          'A demo workflow and a production system look the same in the editor. The difference is what happens when something fails. Before you sign, ask the agency how they handle each of these:',
        ],
        list: [
          'Postgres instead of the default SQLite database, with backups you can restore.',
          'Queue mode with Redis and separate worker processes once volume grows, so one slow workflow does not block the rest.',
          'An error workflow (the Error Trigger node) that alerts a person on WhatsApp, Slack or email with the failed execution link.',
          'Retries and timeouts on every external API call, and idempotency so a retried webhook does not create a duplicate order or lead.',
          'Credentials stored in n8n’s credential manager, never pasted into Code nodes, and separate test and live credentials.',
          'Workflows exported to Git, so changes are tracked and can be rolled back.',
          'Basic monitoring: execution failure counts, queue length and server health, checked daily.',
        ],
      },
      {
        h: 'Check the n8n licence before you build a product on it',
        p: [
          'n8n is fair-code, released under the Sustainable Use License. Using it inside your own business, including self-hosting it for free, is allowed. Offering n8n itself to your customers as a hosted service, or embedding it in a product you sell, needs a commercial licence from n8n. A good agency raises this early if your plan is to sell automations to your own clients.',
        ],
      },
      {
        h: 'Hire an n8n developer or an n8n agency?',
        p: [
          'A freelance n8n developer in India is a good fit for one or two contained workflows when someone on your side can own them afterwards. An n8n agency is the better choice when workflows touch money, customers or several systems, because you need error handling, monitoring and someone accountable when an API changes.',
          'Whichever you choose, ask for the workflows to live in your own n8n instance or account, with documentation and credentials handed over. If you cannot run the system without the person who built it, you have bought a dependency, not an automation.',
        ],
      },
      {
        h: 'How a good n8n project runs',
        p: [
          'Day one is mapping: how the work is done today, every tool involved and the awkward cases, such as duplicate leads, failed payments or a customer replying in Hindi. Next, one working path is built on real data so you can react to it. Then come error handling, alerts and a short handover so your team knows what each workflow does. Aperture Studio typically ships a first automation in 2 to 3 days on this pattern.',
        ],
      },
    ],
    faqs: [
      { q: 'How much does an n8n agency charge in India?', a: 'Published prices on this list start at ₹40,000 for a single workflow (Edesy) and run to ₹3,00,000 for typical scoped automations (Innovatrix Infotech), as of 26 December 2026. Other agencies, including Aperture Studio, quote after a call.' },
      { q: 'Is n8n free to use in India?', a: 'The self-hosted Community edition is free to use inside your own business; you pay only for the server. n8n Cloud and the Enterprise edition are paid plans billed by n8n. Agency fees for building and supporting workflows are separate.' },
      { q: 'Can n8n connect to Tally, Zoho, IndiaMART and WhatsApp?', a: 'Yes. n8n has built-in nodes for Zoho CRM, Google Sheets and the WhatsApp Business Cloud API, and connects to IndiaMART’s Lead Manager API, Razorpay, Shiprocket and Tally Prime through its HTTP Request node or a sync connector.' },
      { q: 'Where should I host n8n for an Indian business?', a: 'If data location matters, self-host on an Indian cloud region such as AWS Mumbai or Azure Central India, with Postgres and backups. If speed matters more, start on n8n Cloud and move later.' },
      { q: 'Can I migrate my Zapier or Make automations to n8n?', a: 'Yes. Most Zaps and Make scenarios can be rebuilt in n8n, usually with fewer steps. Migrate one workflow at a time, run both in parallel for a few days, and switch off the old one only when the outputs match.' },
    ],
  },

  // ───────────────────────────── AI AUTOMATION AGENCIES
  'best-ai-automation-agencies-india': {
    updated: DEC30,
    sections: [
      {
        h: 'What Indian businesses automate first',
        p: ['Across sectors, the first automation is almost always one of these, because they eat hours every day and the result is easy to measure:'],
        list: [
          'Lead follow-up: every enquiry from the website, IndiaMART, JustDial, Meta ads or WhatsApp gets a reply within minutes and lands in the CRM with an owner.',
          'WhatsApp replies: answering repeat questions on price ranges, availability, location and order status, and passing serious buyers to a person.',
          'Calls: reminder, confirmation and qualification calls in Hindi or regional languages, with transfer to a person.',
          'Reporting: daily sales, calls and collections summaries sent automatically instead of built by hand in Excel.',
          'Back office: invoices, GST data, document checks and data entry between tools such as Tally, Zoho and Google Sheets.',
        ],
      },
      {
        h: 'What can a 1 lakh rupee budget buy for a first AI automation?',
        p: ['At agencies that publish prices, ₹1 lakh covers a first project of a few fixed workflows, or a small set of workflows with one connection to your accounting or CRM. It does not cover automating a whole company. These are the figures each firm states on its own site, checked on 30 December 2026.'],
        table: {
          head: ['Firm', 'Published price', 'What the price is for'],
          rows: [
            ['Simeon Solutions, Kochi', '₹40,000, plus 18% GST', 'Three automated workflows. A Tally, Zoho or ERP integration is listed separately at ₹45,000. Its page dates these prices 18 September 2026.'],
            ['Stricent Technologies', '₹40,000 one time', 'Up to six workflows and three integrations, an AI step, a chatbot and 60 days of support. A plan for up to three workflows is ₹25,000.'],
            ['Edesy', '₹40,000 for one workflow', 'A project with several workflows is listed at ₹1 lakh.'],
            ['Innovatrix Infotech', '₹45,000 to ₹1,20,000', 'A workflow with several steps, an AI step and one or two integrations.'],
          ],
        },
        after: [
          'Worked example from the Simeon list: three workflows and a Tally integration come to ₹85,000, or ₹1,00,300 with 18% GST. WhatsApp message charges and AI model usage are billed by those providers on top.',
          'We do not publish a rate card. Send us the task and your budget, and we will quote what can be running within it after a scoping call.',
        ],
      },
      {
        h: 'How to automate reports and follow-ups from Tally and spreadsheets',
        p: ['Keep the software and build a layer that reads from it. TallyHelp documents ways to exchange data with TallyPrime using XML, JSON and ODBC, so ask each agency which of these it will use with your version.'],
        table: {
          head: ['Step', 'What runs', 'What your team does'],
          rows: [
            ['Read', 'Pulls outstanding invoices from Tally and open enquiries from your sheet', 'Confirms which fields are correct at the start'],
            ['Match', 'Links each customer in Tally to the same customer in the sheet', 'Fixes the names that do not match'],
            ['Report', 'Sends the owner a daily summary of sales, overdue amounts and enquiries waiting', 'Says which numbers are worth seeing every day'],
            ['Follow up', 'Drafts a payment reminder or reply for each open item', 'Approves reminders before they go out'],
            ['Fail safely', 'Says the data could not be read, so old figures are not sent as new', 'Opens Tally or restores the export'],
          ],
        },
        after: ['Replacing software is worth considering when the same record lives in several tools and none of them is trusted. For Calling 24o7, a 700-person BPO, we built calling, CRM, QA, incentives and client reporting as one product in place of separate tools.'],
      },
      {
        h: 'No-code automation, AI agents or custom software?',
        p: ['Most good agencies use all three and pick per workflow. This is how to tell which one your problem needs:'],
        table: {
          head: ['Approach', 'What it is', 'Use it when'],
          rows: [
            ['No-code workflows (n8n, Make, Zapier)', 'Triggers and actions connecting your existing tools', 'The steps are fixed and the job is moving data between tools'],
            ['AI steps inside workflows', 'A model classifies, extracts or drafts inside the workflow', 'Inputs are messy: emails, chats, PDFs, call notes'],
            ['AI agents and multi-agent systems', 'Software that decides the next step and uses your tools within limits', 'The job needs judgement across several tools or many variations'],
            ['Custom software', 'A CRM, portal or internal tool built for your process', 'Your process does not fit any off-the-shelf tool'],
          ],
        },
      },
      {
        h: 'Which agency suits which job',
        p: ['Start from the job you need done, then shortlist. These pairings follow what each firm says about its own work in the list above.'],
        table: {
          head: ['Your job', 'Firms to look at', 'What to ask them'],
          rows: [
            ['Follow-ups, WhatsApp and CRM updates for a small team', 'Aperture Studio, Yukti AI', 'Who builds it, and what runs in the first week'],
            ['AI agents or multi-agent systems', 'Aperture Studio, fxis.ai', 'Which agent systems people already use in production'],
            ['Enterprise RPA alongside AI', 'Algonox Technologies, Nividous', 'How approvals, audit logs and licences work'],
            ['Connecting ecommerce and billing tools', 'AyKa AI Technologies', 'What happens when one of the connected tools fails'],
            ['Advice first, then a small build', 'AIiFlowix', 'What you will have at the end if you stop after the advice'],
          ],
        },
      },
      {
        h: 'What to send an AI automation agency before the first call',
        p: ['A quote is only as good as the description behind it. Sending these to every agency on your shortlist also makes their answers comparable:'],
        list: [
          'The task, written as the steps a person takes today, including the cases that go wrong.',
          'How often it happens in a week and how long it takes each time.',
          'The tools involved, such as your CRM, WhatsApp number, dialer, accounting software and spreadsheets, and whether you can give API access.',
          'Two or three real examples of inputs, with personal details removed.',
          'Which steps may run on their own and which need a person to approve them.',
          'The number you want to move, such as time to first reply or hours of data entry.',
        ],
      },
      {
        h: 'Red flags when hiring an AI automation agency',
        p: ['These signs predict a project that drifts or a system nobody can maintain:'],
        list: [
          'No shipped work on their own site, only a services menu and stock screenshots.',
          'A long strategy document before anything runs. A good partner shows a working version within days.',
          'Every answer is the same tool. Agencies that only sell one platform force your problem to fit it.',
          'No talk of failures. Ask what happens when an API is down or the AI gives a wrong answer; you want retries, alerts and a person in the loop.',
          'You will not own the accounts. Workflows, code, prompts and data should sit in your name.',
        ],
      },
      {
        h: 'Data, consent and India’s DPDP Act',
        p: [
          'Automations handle customer names, phone numbers and payment details, so ask where the data is stored and who can see it. Under India’s Digital Personal Data Protection Act, you remain responsible for personal data your vendors process for you. Practical steps: keep data in tools you own, host self-hosted tools in an Indian cloud region where possible, collect consent for WhatsApp and calls, and make sure the agency can delete test data after launch.',
        ],
      },
      {
        h: 'How to measure whether automation worked',
        p: [
          'Agree two or three numbers before the build starts and check them a month after launch: hours of manual work removed each week, time from enquiry to first reply, follow-ups sent on time, or errors in data entry. If an agency cannot tell you which number their work will move, the scope is not clear yet.',
        ],
      },
    ],
    faqs: [
      { q: 'Is AI automation worth it for a small business in India?', a: 'Usually, if you start with one workflow that costs real hours every week, such as lead follow-up or daily reporting. Small teams often see the biggest relative gain because one person stops doing repetitive work.' },
      { q: 'Do I need to change my CRM or tools to automate?', a: 'No. A good agency automates around the tools you already use, such as Zoho, HubSpot, Tally, Google Sheets and WhatsApp. Changing tools should only happen when the current one genuinely blocks the work.' },
      { q: 'What should we automate first with a fixed budget?', a: 'Pick one task your staff repeat every day and can measure, such as payment reminders or first replies to enquiries. Give every agency the same budget and task, and compare what each will have running, what it costs each month and who fixes it when it breaks.' },
      { q: 'Who owns the automations after the project?', a: 'You should. Ask for the workflows, code, prompts and accounts to be in your name, with documentation, so another team could run them if needed.' },
    ],
  },

  // ───────────────────────────── AI AGENT DEVELOPMENT
  'best-ai-agent-development-companies-india': {
    updated: { iso: '2026-12-14', label: '14 December 2026' },
    sections: [
      {
        h: 'Shortlist by the job you need done',
        p: ['Eight names is too many to call. Start with the line that matches your situation and talk to two of them. These pairings follow what each firm says about itself on its own site.'],
        table: {
          head: ['Your situation', 'Start with', 'Ask them'],
          rows: [
            ['You want one agent doing a real job within days, built by the founders', 'Aperture Studio', 'Which actions the agent takes on its own and which wait for approval'],
            ['Your team has already chosen LangGraph, CrewAI or AutoGen', 'Intuz, Vegavid', 'How they test a change before it reaches the live agent'],
            ['You need a price range before the first call', 'SoluLab', 'What a second workflow adds to the published range'],
            ['A large programme that needs many engineers', 'Q3 Technologies, eSparkBiz', 'Who leads the build and how long that person stays on it'],
            ['A smaller custom agent around the systems you already run', 'IMG Global Infotech, Promatics', 'Who maintains it after launch and what that costs each month'],
          ],
        },
      },
      {
        h: 'Three agent builds from our own work',
        p: ['These are systems we built, described by the job each one does and the limit placed on it. Use them as a yardstick: any company on your shortlist should be able to describe its own work at this level.'],
        table: {
          head: ['Client', 'The job', 'The limit on it'],
          rows: [
            ['CapxAI (ZERO)', 'Specialist agents pick up tasks, run them in isolated environments, save what they produce and can raise follow-up tasks for each other', 'An agent asks for a task budget, rules or the CEO agent approve it, and spending is reconciled against receipts'],
            ['AIGTM Channel', 'Agents set up outbound email campaigns, send and follow up, read replies and qualify the people who answer', 'Qualified leads go to the team with their context, inside limits the team sets'],
            ['InterioArty', 'Arty answers website visitors, collects nine lead fields during the conversation and passes the lead to the studio on WhatsApp', 'It answers only from facts the studio has approved and hands anything else to a person'],
          ],
        },
        after: ['ZERO is the one that shows why limits matter. Once an agent can spend money, the approval step and the record of what was spent are part of the product, not an extra.'],
      },
      {
        h: 'Chatbot, workflow or AI agent: which do you need?',
        p: ['Many projects sold as “AI agents” are really chatbots or fixed workflows. That is fine if it fits, but you should know what you are buying:'],
        table: {
          head: ['', 'Chatbot', 'Automated workflow', 'AI agent'],
          rows: [
            ['What it does', 'Answers questions', 'Runs the same steps every time', 'Decides the next step and uses tools to finish a task'],
            ['Handles variation', 'Within its knowledge', 'Poorly; new cases break it', 'Well, within limits you set'],
            ['Takes actions', 'Rarely', 'Yes, fixed actions', 'Yes, chosen per task'],
            ['Risk to manage', 'Wrong answers', 'Broken steps', 'Wrong actions, so permissions and approvals matter'],
          ],
        },
      },
      {
        h: 'What a production AI agent is made of',
        p: ['Whichever company you hire, a reliable agent has the same building blocks. Ask how they handle each one:'],
        list: [
          'Tools: the specific actions the agent may take, such as reading the CRM, sending a WhatsApp message or creating a ticket, each with its own permission.',
          'Knowledge: your documents and data, retrieved at the moment of the task rather than pasted into a prompt once.',
          'Memory: what the agent keeps between steps and between conversations, and what it must forget.',
          'Guardrails: limits on amounts, recipients and actions, plus human approval for anything costly or irreversible.',
          'Logs and evaluation: a record of every decision, and a test set of real cases run before each change goes live.',
          'Hand-off: a clean route to a person, with context, when the agent is unsure.',
        ],
      },
      {
        h: 'Frameworks and models',
        p: [
          'Agent companies in India build on frameworks such as LangGraph, CrewAI, AutoGen, the OpenAI Agents SDK, Anthropic’s Claude tool use and the Model Context Protocol, or on workflow tools such as n8n with agent steps. The framework matters less than the engineering around it: tests, logs and limits. Ask which models they would use for your task and why, and whether you can switch models later without a rebuild.',
        ],
      },
      {
        h: 'Single agent or multi-agent system?',
        p: [
          'Start with one agent doing one job well. Move to a multi-agent system when the job naturally splits into roles, for example one agent researching leads, one writing outreach and one qualifying replies, or when a second agent checking the first one’s output reduces errors. Aperture Studio’s system for AIGTM Channel works this way, and the agent product it built for CapxAI’s ZERO coordinates tasks across many agents.',
        ],
      },
      {
        h: 'How to run an AI agent pilot',
        p: [
          'Pick one task with clear success criteria, collect 30 to 50 real past examples, and have the agent run them before it touches live work. Then run it alongside your team for a week with approvals switched on, review every action, and only remove approvals for actions that were right every time. A company that proposes this kind of pilot is one that has shipped agents before.',
        ],
      },
    ],
    faqs: [
      { q: 'Which AI agent development company suits a small business in India?', a: 'A small, founder-led team usually fits best, because one job can be scoped, built and tested without a programme around it. Aperture Studio works this way from Gurugram. If you need a published price range before talking to anyone, SoluLab lists one for a single-workflow agent.' },
      { q: 'How do I stop an AI agent from doing something costly on its own?', a: 'Give each action its own permission, cap amounts and recipients, and require a person to approve anything that spends money or cannot be undone. Keep a log of each request, approval and result so it can be checked later.' },
      { q: 'Are AI agents safe to use with customer data?', a: 'They can be, with the right controls: limited tool permissions, approval for sensitive actions, logs of every decision, and data kept in systems you own. Ask the developer to show these controls before launch.' },
      { q: 'Which framework is best for building AI agents?', a: 'There is no single best one. LangGraph, CrewAI, AutoGen and the OpenAI Agents SDK are common choices, and some agents are built directly on model APIs or n8n. Choose a team that can explain the trade-off for your task and keep you free to change models.' },
      { q: 'Can an AI agent work with my existing CRM and WhatsApp?', a: 'Yes. Agents use the same APIs your tools already offer, such as Zoho, HubSpot, Salesforce and the WhatsApp Business Platform, so they work inside your current setup.' },
    ],
  },

  // ───────────────────────────── LENDING
  'best-ai-automation-microfinance-nbfc-india': {
    updated: DEC28,
    sections: [
      {
        h: 'What AI collection calls cost in India',
        p: ['These are prices or estimates from each company’s own site, checked on 26 and 27 December 2026. GST is extra. A per-call price and a per-minute price can only be compared once you know your average call length.'],
        table: {
          head: ['Company', 'Published price', 'What to know'],
          rows: [
            ['Aperture Studio', 'From ₹2 a minute', 'Depends on volume and languages; build quoted separately'],
            ['Sarvam AI', '₹3.50 a minute, ₹3.00 on Business', 'Phone line charged separately; calls round up to a full minute'],
            ['Bolna', 'From ₹3.68 a minute', 'Its FAQ says telephony and a platform fee are added'],
            ['Caller Digital', 'Estimates ₹4 to ₹9 for each completed call', 'Includes telephony'],
            ['Ringg AI', '₹6 a connected minute', 'Telephony included; numbers cost ₹499 a month'],
          ],
        },
        after: [
          'As an example, 50,000 connected minutes a month comes to ₹1 lakh at ₹2 a minute and ₹3 lakh at ₹6 a minute, before GST and any build cost.',
          'Compare that with what you already spend. Add up salaries, dialer seats and agency bills for reminder calls, then divide by the minutes your team spends connected to borrowers.',
        ],
      },
      {
        h: 'RBI and TRAI rules for calls to borrowers',
        p: ['RBI’s Third Amendment to its conduct directions for NBFCs, dated 6 August 2026, applies from 1 January 2027. These are the points that affect a calling system. This is a summary, so have your compliance team read the RBI and TRAI documents.'],
        table: {
          head: ['Rule', 'What the calling system needs'],
          rows: [
            ['Recovery contact only between 8 am and 7 pm, unless the borrower has expressly asked otherwise (RBI)', 'A fixed calling window, with exceptions recorded for each borrower'],
            ['A borrower’s request not to be called at a particular time should normally be respected (RBI)', 'Blocked hours saved per borrower and checked before each call'],
            ['The time and number of recovery calls must be logged (RBI)', 'A log for every attempt, including unanswered calls'],
            ['Recordings of recovery calls kept for six months, or until a court case ends, with reasonable precautions such as telling the borrower the call is recorded (RBI)', 'Searchable storage and a recording notice in the script'],
            ['Dues discussed only with the borrower or guarantor (RBI)', 'An identity check before any amount is mentioned'],
            ['Service and transactional calls by NBFCs made from 1600-series numbers (TRAI)', 'The right number series on the phone line. The deadlines were 1 February 2026 above ₹5,000 crore in assets and 1 March 2026 for others'],
            ['Promotional calls made from 140-series numbers (TRAI)', 'Loan offers kept separate from reminder calls'],
          ],
        },
      },
      {
        h: 'Which collection calls to give AI first',
        p: [],
        table: {
          head: ['Call', 'AI or a person', 'Why'],
          rows: [
            ['Reminder before the EMI date', 'AI', 'Same script every time, high volume'],
            ['Bounced payment in the first few days', 'AI, with transfer', 'Many borrowers only need a new payment date or a link'],
            ['Promise to pay not kept', 'AI for one follow-up, then a person', 'The reason starts to matter more than the reminder'],
            ['Dispute, hardship or a death in the family', 'A person', 'Needs judgement and care'],
            ['Settlement or legal discussion', 'A person', 'Changes the borrower’s obligations'],
          ],
        },
      },
    ],
    faqs: [
      { q: 'Does RBI approve AI voice bot vendors for collections?', a: 'The 2026 amendment does not mention AI calling or list approved vendors. The NBFC stays responsible, including for the recovery agencies it uses. Ask each vendor to show calling-hour limits, call logs, six months of recordings and an identity check before dues are discussed.' },
      { q: 'What time can an NBFC call a borrower for loan recovery?', a: 'Between 8 am and 7 pm under RBI’s rules, unless the borrower or guarantor has expressly asked for contact at another time.' },
      { q: 'Which AI voice bot handles collections in Hinglish?', a: 'Sarvam AI, Caller Digital and Aperture Studio all offer Hindi and Hinglish calling. Ask each for a test on your own script over a real phone line, because website demos use clean audio.' },
      { q: 'How much does an AI collections call cost?', a: 'Published rates we checked in December 2026 run from ₹2 to ₹6 a minute, and one vendor estimates ₹4 to ₹9 for each completed call. Telephony, GST and setup may be extra.' },
    ],
  },

  // ───────────────────────────── VOICE AGENTS
  'best-ai-voice-agents-india': {
    updated: DEC27,
    sections: [
      {
        h: 'AI calling agent prices in India compared',
        p: ['Each figure comes from the company’s own site, checked on 26 December 2026. GST is extra, and what a minute includes differs, so read the last column with the price.'],
        table: {
          head: ['Company', 'Published price', 'Indian languages', 'What to know'],
          rows: [
            ['Aperture Studio', 'From ₹2 a minute; build quoted after a short call', 'Five live in its BPO deployment', 'Built into your CRM, dialer and hand-off rules'],
            ['Sarvam AI', '₹3.50 a minute, ₹3.00 on Business', '11, plus English', 'Phone line charged separately; calls round up to a full minute'],
            ['Bolna', 'From ₹3.68 a minute, ₹5.52 with Standard models', '22+', 'Its FAQ says telephony and a platform fee are added per minute'],
            ['Ringg AI', '₹6 a connected minute', 'Hindi, Tamil, Telugu, Kannada and more', 'Telephony included; numbers cost ₹499 a month'],
            ['telecaller.ai', '₹19,999 a month for 1,500 minutes', '10+', 'Managed service with a 3-month minimum'],
            ['SquadStack.ai', 'Quoted; describes ₹2 to ₹5 a minute as typical in India', '9', 'Sells to large sales and collections teams'],
            ['Gnani.ai', 'Not published', '18+', 'Private cloud, on-premise and air-gapped options'],
            ['MyOperator', 'Ask for the AI plan price', 'Hindi, Hinglish and 9 more', 'Part of its business phone suite'],
          ],
        },
        after: ['To turn a per-minute rate into a monthly bill, use the AI calling cost calculator with your own call volume and average call length.'],
      },
      {
        h: 'Which AI calling agent fits your business?',
        p: [],
        table: {
          head: ['Your situation', 'Start with'],
          rows: [
            ['You want calls handled inside your own CRM and dialer, and no one in-house to build it', 'A custom build, such as Aperture Studio’s'],
            ['You have a developer and want to test this week', 'Bolna or Sarvam AI, both pay as you go'],
            ['You want one rate that includes the phone line', 'Ringg AI'],
            ['You are a bank, insurer or lender with strict data rules', 'Gnani.ai, Sarvam AI Enterprise or a self-hosted build'],
            ['You already run on a business phone or contact-centre suite', 'MyOperator or Ozonetel'],
            ['You run a large outbound sales floor', 'SquadStack.ai, or a custom build if the calls must follow your own process'],
          ],
        },
      },
      {
        h: 'How an AI calling agent works',
        p: [
          'Every AI voice agent is a chain of parts: telephony to place and receive the call, speech recognition to turn the caller’s words into text, a language model to decide what to say and do, and speech synthesis to reply. Around that sit the dialer, the CRM, call recordings and reporting. Most problems on real Indian calls come from the joins between these parts, not from the model itself.',
        ],
        table: {
          head: ['Part', 'What to check'],
          rows: [
            ['Telephony', 'Indian numbers, caller ID, call quality on mobile networks, compliance with TRAI rules'],
            ['Speech recognition', 'Accuracy on Hindi, Hinglish and your regional languages, with background noise'],
            ['Language model', 'Sticks to approved scripts, handles interruptions, knows when to transfer'],
            ['Voice', 'Natural pace and pronunciation of Indian names, places and numbers'],
            ['Latency', 'Replies fast enough that callers do not talk over the agent'],
            ['Integration', 'Writes outcomes to your CRM and dialer, books callbacks, triggers WhatsApp follow-ups'],
          ],
        },
      },
      {
        h: 'Where AI calling works best in India',
        p: [],
        list: [
          'Payment and EMI reminders, with transfer to a collections agent for disputes.',
          'Lead qualification for real estate, education, insurance and loans, with hot leads passed straight to sales.',
          'Appointment, delivery and COD order confirmations.',
          'Feedback and NPS calls after a purchase or service visit.',
          'After-hours inbound calls: answering common questions and booking a callback.',
        ],
        after: ['Calls that need negotiation, complaints with emotion, or regulated advice should still go to a person, with the AI handling the routine part and the hand-off.'],
      },
      {
        h: 'Compliance for AI calls in India',
        p: [
          'Promotional calls in India fall under TRAI’s commercial communication rules: registered telemarketing headers and number series, respect for Do Not Disturb preferences, and calling only within permitted hours. Service and transactional calls follow separate rules. Tell callers at the start that they are speaking to an AI assistant, offer a person on request, and store recordings and transcripts securely under the DPDP Act. A good provider brings this up before you do.',
        ],
      },
      {
        h: 'Platform or a built-for-you voice agent?',
        p: [
          'Self-serve platforms such as Bolna, Ringg AI and Sarvam AI give you the voice engine and a builder, priced per minute. You still design the call flows, write and test prompts, connect the dialer and CRM, and review calls. A builder such as Aperture Studio does that work for you and runs the agent inside your operation, which costs more upfront but saves the months most teams lose learning to tune voice agents on live calls.',
        ],
      },
      {
        h: 'How to run a voice agent pilot',
        p: [
          'Choose one call type, write the approved script and the transfer rules, and start with a few hundred calls to real customers. Listen to a sample of recordings every day for the first week, track connect rate, completion rate, transfer rate and complaints, and fix the script before raising volume. Expect the first week to surface accents, names and edge cases that no demo will show.',
        ],
      },
    ],
    faqs: [
      { q: 'Is AI calling legal in India?', a: 'Yes, when it follows TRAI’s rules for commercial communication, respects Do Not Disturb preferences for promotional calls, uses the right number series and calling hours, and discloses that the caller is an AI.' },
      { q: 'Which languages can AI calling agents handle in India?', a: 'Leading providers handle Hindi, Hinglish and English plus several regional languages such as Tamil, Telugu, Marathi, Bengali, Kannada and Gujarati. Test your own languages on real calls before committing.' },
      { q: 'Can an AI voice agent work with my existing dialer and CRM?', a: 'Yes, through the dialer’s and CRM’s APIs. Call outcomes, recordings and callbacks should be written back automatically so your team sees everything in one place.' },
    ],
  },

  // ───────────────────────────── AI CHATBOT DEVELOPMENT
  'best-ai-chatbot-development-companies-india': {
    updated: NOV29,
    sections: [
      {
        h: 'Rule-based bot or AI chatbot?',
        p: [],
        table: {
          head: ['', 'Rule-based bot', 'AI chatbot'],
          rows: [
            ['How it answers', 'Menus and fixed replies', 'Understands free text and answers from your approved content'],
            ['Handles new questions', 'No', 'Yes, within your content'],
            ['Languages', 'Only the scripted ones', 'Hindi, Hinglish, English and more without separate scripts'],
            ['Risk', 'Frustrated users stuck in menus', 'Wrong answers, so limits and hand-off matter'],
            ['Best for', 'Very simple, fixed flows', 'Sales enquiries, support and lead qualification'],
          ],
        },
        after: ['Most good builds today combine both: AI for understanding and answering, fixed steps for anything that must happen exactly the same way, such as collecting an order number or booking a slot.'],
      },
      {
        h: 'WhatsApp, website or Instagram: where your chatbot should live',
        p: [
          'In India most customer conversations already happen on WhatsApp, so a WhatsApp chatbot on the official WhatsApp Business Platform is usually the first channel. Meta charges per template message by category, such as marketing, utility and authentication, while replies inside an open customer service window are free. A website assistant catches visitors who are comparing options, and Instagram DMs matter for D2C, interiors, fashion and food brands. One knowledge base can serve all three.',
        ],
      },
      {
        h: 'What a good AI chatbot should do',
        list: [
          'Answer only from facts you approve, such as your services, price ranges you publish, policies and FAQs, and say so when it does not know.',
          'Qualify the enquiry with a few natural questions and save the answers to your CRM.',
          'Hand the conversation to a person on WhatsApp with the full context, during working hours or as a callback.',
          'Work in Hindi, Hinglish and English without separate scripts.',
          'Log every conversation so you can review answers and improve the content each week.',
        ],
        p: [],
      },
      {
        h: 'How to judge a chatbot before launch',
        p: [
          'Collect 50 real questions from your WhatsApp, calls and email, including rude, vague and off-topic ones, and test the bot on all of them. Count how many it answers correctly, how many it hands over correctly, and how many it gets wrong. A chatbot that hands over too often is annoying; one that guesses is dangerous. Fix the content and rules until wrong answers are close to zero, then launch.',
        ],
      },
    ],
    faqs: [
      { q: 'Do I need the official WhatsApp Business API for a chatbot?', a: 'For an automated chatbot at any real volume, yes. The WhatsApp Business Platform, through Meta directly or a provider, is the supported way to automate replies and send template messages. Unofficial tools risk your number being banned.' },
      { q: 'Can an AI chatbot reply in Hindi?', a: 'Yes. Modern AI chatbots understand and reply in Hindi, Hinglish and English, and can switch language to match the customer.' },
      { q: 'Will an AI chatbot give wrong answers?', a: 'It can if it is not limited. A well-built chatbot answers only from content you approve, says when it does not know, and hands over to a person, which keeps wrong answers rare.' },
    ],
  },
};

export const depthOf = (g: Guide): Depth | undefined => guideDepth[g.slug];

// The page's real last-change date: the guide's own depth refresh, a later publish date, or the global update.
export function updatedOf(g: Guide): { iso: string; label: string } {
  const c = [{ iso: UPDATED, label: UPDATED_LABEL }];
  if (g.published) c.push(g.published);
  const d = guideDepth[g.slug];
  if (d) c.push(d.updated);
  return c.reduce((a, b) => (b.iso > a.iso ? b : a));
}

export const allFaqs = (g: Guide) => [...g.faqs, ...(guideDepth[g.slug]?.faqs || [])];
