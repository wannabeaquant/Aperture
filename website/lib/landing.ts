// Service landing pages, one per buyer search. Facts must match lib/data.ts: no new clients,
// numbers or timelines. AI calling is five languages; 14 is the BPO platform's overall regional scope.

import { placeLandings } from './places';

export type Landing = {
  slug: string; keyword: string; title: string; description: string;
  h1: string[];          // poster lines for the big headline
  lead: string;          // the one-paragraph answer
  build: string[];       // what we build
  how: { t: string; d: string }[];
  work: { slug: string; name: string; why: string }[];
  timeline: string;
  faqs: { q: string; a: string }[];
  guide?: { href: string; label: string };
  place?: string;        // city and area pages (lib/places.ts): listed under 'Where we work', not in the footer
};

const fast = 'Automations typically ship in 2 to 3 days, multi-agent systems in under a week and websites in 4 to 5 days. We confirm the exact timeline after a short scoping call.';

export const landings: Landing[] = [
  {
    slug: 'ai-automation-agency-india',
    keyword: 'ai automation agency in india',
    title: 'AI Automation Agency in India: Services for Businesses',
    description: 'AI automation company in India. Aperture Studio automates lead follow-up, CRM updates, WhatsApp, calls and reports, and typically ships in 2 to 3 days.',
    h1: ['"AI AUTOMATION', 'AGENCY, INDIA"'],
    lead: 'Aperture Studio is an AI automation agency in India, run by two founders. We take the repetitive work off your team: lead follow-ups, CRM updates, WhatsApp and Instagram replies, calls, document handling and reporting. A working automation usually reaches you in 2 to 3 days.',
    build: ['Lead capture, qualification and follow-up', 'CRM updates and data entry', 'WhatsApp and Instagram replies', 'AI calling and call summaries', 'Daily and weekly reporting', 'n8n and custom workflows with AI steps'],
    how: [
      { t: 'Map the real work', d: 'We start from how the task is done today, awkward edge cases included, and agree what a good result looks like.' },
      { t: 'Ship something working early', d: 'A first version runs on your real data within days, while changing your mind is still cheap.' },
      { t: 'Stay through launch', d: 'Both founders stay for launch, training and the fixes that only show up once people use it.' },
    ],
    work: [
      { slug: 'livedelite-interiors', name: 'LiveDelite Interiors', why: 'One AI front desk across Instagram, WhatsApp and phone, with every lead in one list.' },
      { slug: 'aigtm-channel', name: 'AIGTM Channel', why: 'A multi-agent system that runs outbound email campaigns and qualifies replies.' },
      { slug: 'calling-24o7', name: 'Calling 24o7', why: 'One operating system for a 700-person BPO, with AI calling and human transfer.' },
    ],
    timeline: fast,
    faqs: [
      { q: 'What does an AI automation agency do?', a: 'It builds systems that do repetitive work for your team, such as following up leads, updating your CRM, answering WhatsApp, making calls and preparing reports, using AI where judgement is needed.' },
      { q: 'How fast can you deliver?', a: fast },
      { q: 'How much does it cost?', a: 'Pricing depends on the workflow, tools and volume. We keep pricing affordable and do not publish a rate card; a founder quotes after a short call.' },
      { q: 'Do you work remotely?', a: 'Yes. Scoping happens on a call or WhatsApp, and you see working versions as we build.' },
    ],
    guide: { href: 'https://apertureautomates.com', label: 'Best AI automation agencies in India, compared' },
  },
  {
    slug: 'n8n-automation-services',
    keyword: 'n8n automation services india',
    title: 'n8n Automation Services and n8n Developers in India',
    description: 'n8n automation services from Aperture Studio: workflow design, AI agents inside n8n, self-hosting, and Zapier or Make migrations. Typical delivery 2 to 3 days.',
    h1: ['"N8N', 'AUTOMATION"'],
    lead: 'Aperture Studio provides n8n automation services to businesses in India that want lead follow-up, reminders, reports or data entry to run without someone doing each step by hand. Our n8n developers in Gurugram design, build and maintain the workflows on n8n Cloud or your own server, with AI steps, CRM and WhatsApp connections, and error alerts.',
    build: ['New n8n workflows end to end', 'AI agent and LLM steps inside n8n', 'CRM, WhatsApp, email and Sheets integrations', 'Self-hosted n8n with monitoring', 'Zapier and Make migrations', 'Retries, error alerts and logging'],
    how: [
      { t: 'Pick the workflow', d: 'We start with the one workflow that costs your team the most hours.' },
      { t: 'Build it production-grade', d: 'Error branches, retries and alerts from day one, so it keeps running at 2am.' },
      { t: 'Hand it over', d: 'Workflows, credentials and notes live in your account. No lock-in.' },
    ],
    work: [
      { slug: 'aigtm-channel', name: 'AIGTM Channel', why: 'Campaign automation and lead qualification run by a multi-agent system.' },
      { slug: 'livedelite-interiors', name: 'LiveDelite Interiors', why: 'Instagram, WhatsApp and call enquiries automated into one lead list.' },
    ],
    timeline: fast,
    faqs: [
      { q: 'Do you build in n8n?', a: 'Yes, regularly, and we go beyond n8n with custom agents or software when a workflow needs it.' },
      { q: 'Cloud or self-hosted?', a: 'n8n Cloud is quicker to start; self-hosting is cheaper at volume and keeps data with you. We recommend one based on your volume and data.' },
      { q: 'Can you migrate our Zapier or Make automations?', a: 'Yes. We rebuild them in n8n, run both side by side, then switch over.' },
      { q: 'How long does it take?', a: fast },
    ],
    guide: { href: 'https://apertureautomates.com/best-n8n-agencies-india', label: 'Best n8n agencies in India, compared' },
  },
  {
    slug: 'ai-voice-agent-development',
    keyword: 'ai voice agent development india',
    title: 'AI Voice Agent Development in India (Hindi and Regional Languages)',
    description: 'Custom AI voice and calling agents in Hindi and regional languages, built into your dialer, CRM and reporting, with transfer to a person. By Aperture Studio.',
    h1: ['"AI VOICE', 'AGENTS"'],
    lead: 'We build phone agents that call your customers or pick up for you in Hindi and regional languages, and hand over to a person when the call needs one. We wire them into your dialer, CRM, callbacks and reporting, so the agent is part of your operation, not another tool.',
    build: ['Inbound and outbound calling agents', 'Hindi, Hinglish and regional languages', 'Transfer to a person with context', 'Dialer, CRM and callback integration', 'Call QA and reporting', 'Collections, reminders and lead qualification flows', 'Self-hosted setup on your own servers or cloud'],
    how: [
      { t: 'Script from real calls', d: 'We design the flow from your actual calls and edge cases, not a demo script.' },
      { t: 'Pilot on your numbers', d: 'A small live pilot on your own customers before scaling up.' },
      { t: 'Measure and hand over', d: 'Call outcomes, transfers and QA in one view, with your team trained on it.' },
    ],
    work: [
      { slug: 'calling-24o7', name: 'Calling 24o7', why: 'AI calling inside the operating system for a 700-person BPO serving 14 regional languages, with approved workflows in five languages.' },
      { slug: 'persuaders', name: 'Persuaders', why: 'The same platform on a 24/7 floor serving fifteen-plus enterprise partners.' },
      { slug: 'livedelite-interiors', name: 'LiveDelite Interiors', why: 'Calls answered by AI alongside WhatsApp and Instagram.' },
    ],
    timeline: 'Voice agent timelines depend on languages, integrations and call volume. A founder gives you a timeline after a short call.',
    faqs: [
      { q: 'Which languages can the voice agent speak?', a: 'Hindi, Hinglish and regional languages. In our BPO work, AI calling runs approved workflows in five languages.' },
      { q: 'Can it transfer to a human?', a: 'Yes. It passes the call to a person with the context when the call needs one.' },
      { q: 'Can the voice agent be self-hosted?', a: 'Yes. We offer self-hosted voice AI on your own servers or cloud. Which parts run there, including the speech and language models, is agreed during scoping.' },
      { q: 'Should I use a platform or a custom build?', a: 'Platforms are cheaper per minute if you have people to design flows and integrations. We build and run it inside your operation if you do not.' },
      { q: 'How much does it cost?', a: 'It depends on volume, languages and integrations. We keep pricing affordable, and a founder quotes after a short call.' },
    ],
    guide: { href: 'https://aperturebuilds.com/best-ai-voice-agents-india', label: 'Best AI voice agents in India, compared' },
  },
  {
    slug: 'whatsapp-chatbot-development',
    keyword: 'whatsapp chatbot development company india',
    title: 'WhatsApp Chatbot Development Company in India',
    description: 'AI WhatsApp and Instagram bots that answer from your own facts, qualify leads and hand them to your team. Built by Aperture Studio, typically in days.',
    h1: ['"WHATSAPP', 'CHATBOTS"'],
    lead: 'We build WhatsApp, Instagram and website assistants that answer from facts you approve, qualify the person as the conversation goes, and hand the lead to your team at the right moment, with everything landing in one inbox.',
    build: ['WhatsApp Business API bots', 'Instagram DM automation', 'Website chat assistants', 'Lead qualification and handover', 'CRM and Sheets sync', 'One lead inbox for the team'],
    how: [
      { t: 'Your facts only', d: 'The bot answers from what you approve, so it never invents prices or promises.' },
      { t: 'Qualify, then hand over', d: 'It collects what your team needs and passes the lead on WhatsApp.' },
      { t: 'Live in days', d: 'A first version goes live quickly and improves from real conversations.' },
    ],
    work: [
      { slug: 'interioarty', name: 'InterioArty', why: 'Arty answers from approved studio facts and hands qualified leads to the team on WhatsApp.' },
      { slug: 'livedelite-interiors', name: 'LiveDelite Interiors', why: 'One AI front desk across Instagram, WhatsApp and phone.' },
    ],
    timeline: fast,
    faqs: [
      { q: 'Do you build WhatsApp chatbots for businesses in Faridabad and Delhi NCR?', a: 'Yes. We are based in Gurugram and work with businesses in Faridabad, Delhi, Noida and the rest of the NCR. Scoping can happen on a call or in person.' },
      { q: 'Do I need the WhatsApp Business API?', a: 'For an automated bot, yes. We help set it up through a provider and build the bot on top.' },
      { q: 'Will the bot make things up?', a: 'Our bots answer only from facts you approve and hand anything else to your team.' },
      { q: 'How long does it take?', a: fast },
      { q: 'What does it cost?', a: 'It depends on channels, volume and integrations. We keep pricing affordable, and a founder quotes after a short call.' },
    ],
  },
  {
    slug: 'ai-agent-development',
    keyword: 'ai agent development company india',
    title: 'AI Agent Development Company in India',
    description: 'Custom AI agents and multi-agent systems that use your tools and data, stay inside limits you set, and ship in under a week. Built by Aperture Studio.',
    h1: ['"AI AGENT', 'DEVELOPMENT"'],
    lead: 'Aperture Studio is an AI agent development company in Gurugram, India. We build AI agents that work with your own data and tools, remember context and stay inside the limits you set, and multi-agent systems where specialist agents plan a job, pass work along and check each other’s results. Multi-agent systems typically ship in under a week.',
    build: ['Single-task agents for one job', 'Multi-agent systems with hand-offs', 'Tool use: CRM, email, Sheets, internal APIs', 'Memory and persistent outputs', 'Permissions, limits and human approval', 'Logs and monitoring'],
    how: [
      { t: 'One job first', d: 'We start with one well-defined job the agent can do reliably.' },
      { t: 'Guardrails before features', d: 'Limits, approvals and logs are part of the first version.' },
      { t: 'Then expand', d: 'Add agents once the first one has earned trust.' },
    ],
    work: [
      { slug: 'zero-capxai', name: 'CapxAI', why: 'The full mainnet product behind ZERO: agent workspace, orchestration, persistent outputs and controls.' },
      { slug: 'aigtm-channel', name: 'AIGTM Channel', why: 'A multi-agent system running outbound campaigns and qualifying replies.' },
    ],
    timeline: fast,
    faqs: [
      { q: 'What is the difference between a chatbot and an AI agent?', a: 'A chatbot answers questions. An agent takes actions: it looks things up, updates records, sends messages and finishes tasks within limits you set.' },
      { q: 'How fast can you build one?', a: fast },
      { q: 'Who owns the code and data?', a: 'You do. Code, prompts, data and accounts end up in your name.' },
      { q: 'How much does it cost to build an AI agent in India?', a: 'It depends on the job, the tools the agent has to use and how often it runs. We do not publish a rate card. We quote after a short scoping call and list model and hosting costs separately from the build.' },
    ],
    guide: { href: 'https://aperturebuilds.com', label: 'Best AI agent development companies in India, compared' },
  },
  {
    slug: 'ai-chatbot-development',
    keyword: 'ai chatbot development company in india',
    title: 'AI Chatbot Development Company in India',
    description: 'Custom AI chatbots for your website, WhatsApp and Instagram that answer from your facts, qualify leads and hand them to your team. Built by Aperture Studio in days.',
    h1: ['"AI CHATBOT', 'DEVELOPMENT"'],
    lead: 'We build AI chatbots that do a job: answer customers from facts you approve, qualify leads as the conversation goes, and pass them to your team on WhatsApp. One assistant can run on your website, WhatsApp and Instagram, with every lead in one inbox.',
    build: ['Website chat assistants', 'WhatsApp and Instagram bots', 'Answers grounded in your own content', 'Lead qualification and handover', 'CRM, Sheets and helpdesk sync', 'Internal knowledge assistants'],
    how: [
      { t: 'One job first', d: 'Lead capture, support or internal search. We build for one and measure it.' },
      { t: 'No made-up answers', d: 'The bot answers from your approved facts and hands anything else to a person.' },
      { t: 'Live in days', d: 'A first version goes live quickly and improves from real conversations.' },
    ],
    work: [
      { slug: 'interioarty', name: 'InterioArty', why: 'Arty answers from approved studio facts, qualifies leads and hands them over on WhatsApp, with about 130ms to first token.' },
      { slug: 'livedelite-interiors', name: 'LiveDelite Interiors', why: 'One AI front desk across Instagram, WhatsApp and phone.' },
    ],
    timeline: fast,
    faqs: [
      { q: 'How is this different from a chatbot builder?', a: 'Builders give you a tool to configure. We build and run the assistant for you, connected to your tools and trained on your facts.' },
      { q: 'Will it work on WhatsApp too?', a: 'Yes. The same assistant can run on your website, WhatsApp and Instagram.' },
      { q: 'How long does it take?', a: fast },
      { q: 'What does it cost?', a: 'It depends on channels, volume and integrations. We keep pricing affordable, and a founder quotes after a short call.' },
    ],
    guide: { href: 'https://aperturebuilds.com/best-ai-chatbot-development-companies-india', label: 'Best AI chatbot development companies in India, compared' },
  },
  {
    slug: 'custom-crm-development',
    keyword: 'custom crm development company in india',
    title: 'Custom CRM Development Company in India',
    description: 'Custom CRMs and internal tools built around how your team works: leads, callbacks, QA, incentives, approvals and reporting, with AI where it helps. By Aperture Studio.',
    h1: ['"CUSTOM', 'CRM"'],
    lead: 'Aperture Studio is a custom CRM development company in Gurugram, India. We build CRMs and internal tools around how your team actually works: leads and callbacks, approvals, QA, incentives, admin panels and the reports your clients and managers read.',
    build: ['Lead, deal and callback management', 'Admin panels and approvals', 'QA, incentives and workforce records', 'Client and management reporting', 'WhatsApp, calling and email built in', 'AI for follow-ups and summaries'],
    how: [
      { t: 'Map how you work', d: 'We start from your real process and the reports people need.' },
      { t: 'Ship in slices', d: 'The most-used screens first, so your team gets value early.' },
      { t: 'Own it outright', d: 'Your code, your data, your accounts.' },
    ],
    work: [
      { slug: 'calling-24o7', name: 'Calling 24o7', why: 'Dialer, CRM, workforce, QA, incentives and client reporting in one product for a 700-person BPO.' },
      { slug: 'pribhum-nest', name: 'PriBhum Nest', why: 'Admin panel and app for listings, enquiries, KYC and rewards.' },
    ],
    timeline: 'Depends on the number of modules. A founder scopes it with you and we ship the first screens early.',
    faqs: [
      { q: 'Why custom instead of Zoho or HubSpot?', a: 'Off-the-shelf CRMs are great when your process is standard. When it is not, such as BPO QA and incentives or PG listings and KYC, a custom CRM fits the work and replaces several tools.' },
      { q: 'Can it include AI?', a: 'Yes: AI calling, follow-ups, summaries and lead scoring where they save time.' },
      { q: 'Who owns the code?', a: 'You do.' },
      { q: 'How much does it cost to build a custom CRM?', a: 'It depends on the modules, user roles, integrations and how much data has to be moved. We do not publish a rate card. We quote after a short scoping call, with hosting and any AI usage listed separately.' },
    ],
  },
  {
    slug: 'ai-calling-software',
    keyword: 'ai calling agents in india',
    title: 'AI Calling Company in India: AI Calling Agents and Software',
    description: 'AI calling agents for Indian businesses from ₹2 a minute: lead calls, reminders and support in Hindi and regional languages. Hear recorded calls.',
    h1: ['"AI', 'CALLING"'],
    lead: 'Aperture Studio is an AI calling company in Gurugram, India. We build AI calling agents that call your leads and customers or answer your phone in Hindi and regional languages, and transfer to a person when needed. The agent works with your CRM and dialer, and every call is recorded and reported. Calling rates start from ₹2 a minute.',
    build: ['Outbound qualification and reminders', 'Inbound answering and routing', 'Hindi, Hinglish and regional languages', 'Transfer to a person with context', 'CRM and dialer integration', 'Call outcomes and QA reporting'],
    how: [
      { t: 'Approved workflows only', d: 'We script the calls the AI handles and route everything else to people.' },
      { t: 'Pilot first', d: 'A small live pilot on your own numbers before scaling.' },
      { t: 'Report every call', d: 'Outcomes, transfers and QA in one view.' },
    ],
    work: [
      { slug: 'calling-24o7', name: 'Calling 24o7', why: 'AI calling inside a 700-person BPO platform, approved workflows in five languages.' },
      { slug: 'persuaders', name: 'Persuaders', why: 'The same platform on a 24/7 floor.' },
    ],
    timeline: 'Depends on languages, integrations and volume. A founder gives you a timeline after a short call.',
    faqs: [
      { q: 'Which languages are supported?', a: 'Hindi, Hinglish and regional languages; our BPO deployment runs approved workflows in five languages.' },
      { q: 'Is it a platform I configure?', a: 'No. We set it up, integrate it and run it with you.' },
      { q: 'Can it do collections calls?', a: 'Yes, on approved scripts such as payment reminders, with sensitive cases transferred to a person.' },
      { q: 'What does it cost?', a: 'Calling rates start from ₹2 a minute. Your rate depends on call volume, languages and how much we connect to your systems, and a founder gives you the full monthly figure after a short call.' },
    ],
    guide: { href: 'https://aperturebuilds.com/best-ai-voice-agents-india', label: 'Best AI voice agents in India, compared' },
  },
  {
    slug: 'ai-receptionist',
    keyword: 'ai receptionist india',
    title: 'AI Receptionist in India for Calls and WhatsApp',
    description: 'An AI front desk that answers calls, WhatsApp and Instagram any hour, captures every enquiry in one list and hands over to your team. Built by Aperture Studio.',
    h1: ['"AI', 'RECEPTIONIST"'],
    lead: 'We build an AI front desk that answers your calls, WhatsApp and Instagram at any hour, captures every enquiry in one list, books or qualifies where it can, and hands the conversation to your team whenever a person is needed.',
    build: ['Answers calls in Hindi and English', 'WhatsApp and Instagram replies', 'Enquiries in one central list', 'Booking and qualification', 'Hand-off to your team', 'Daily summary of enquiries'],
    how: [
      { t: 'Learn your front desk', d: 'We capture what your team says to callers today, and what it never says.' },
      { t: 'Go live on one channel', d: 'Start with calls or WhatsApp, then add the rest.' },
      { t: 'Never lose a lead', d: 'Every enquiry lands in one list your team works through.' },
    ],
    work: [
      { slug: 'livedelite-interiors', name: 'LiveDelite Interiors', why: 'An AI system answering Instagram DMs, WhatsApp and inbound calls at any hour, with one lead list.' },
      { slug: 'interioarty', name: 'InterioArty', why: 'A website assistant that qualifies and hands over on WhatsApp.' },
    ],
    timeline: fast,
    faqs: [
      { q: 'Can it answer phone calls?', a: 'Yes. It answers calls, handles common questions and transfers to a person when needed.' },
      { q: 'Our enquiries come through phone calls, our website, WhatsApp and Instagram. Can one system handle all of them?', a: 'Yes. For LiveDelite Interiors we built one AI system that answers Instagram DMs, WhatsApp and inbound calls, keeps every lead in one list and hands over to a person when needed. Website enquiries can feed the same list.' },
      { q: 'What about after hours?', a: 'It answers at any hour and leaves your team a list of enquiries to follow up.' },
      { q: 'How long does it take?', a: fast },
      { q: 'What does it cost?', a: 'It depends on channels and volume. We keep pricing affordable, and a founder quotes after a short call.' },
    ],
  },
  {
    slug: 'bpo-crm-software',
    keyword: 'bpo crm software india',
    title: 'BPO and Call Centre CRM Software in India, Built for Your Floor',
    description: 'One operating system for BPOs and call centres: dialer, CRM, QA, incentives, workforce and client reporting, with regional-language AI calling. Built by Aperture Studio.',
    h1: ['"BPO', 'SOFTWARE"'],
    lead: 'We build one operating system for calling teams in place of a stack of disconnected tools: campaign dialer, CRM and callbacks, workforce records, evidence-linked QA, incentives, a live floor view and client reporting, with regional-language AI calling that transfers to a person.',
    build: ['Campaign dialer, CRM and callbacks', 'Regional-language AI calling with human transfer', 'Evidence-linked QA and coaching', 'Workforce records and incentives', 'Live floor view', 'Reporting for each client'],
    how: [
      { t: 'Map your floor', d: 'We start from how your campaigns, QA and reporting run today.' },
      { t: 'Replace tools in stages', d: 'Move one piece at a time so the floor never stops.' },
      { t: 'Report honestly', d: 'Clear numbers on what works and what is still being measured.' },
    ],
    work: [
      { slug: 'calling-24o7', name: 'Calling 24o7', why: 'A 700-person BPO on one system, serving 14 regional languages.' },
      { slug: 'persuaders', name: 'Persuaders', why: 'A 24/7 floor of 300 to 400 people serving fifteen-plus enterprise partners.' },
    ],
    timeline: 'Depends on the size of the floor and which tools are replaced first. A founder scopes it with you on a call.',
    faqs: [
      { q: 'Is this off-the-shelf software?', a: 'No. It is a platform we set up for your floor, campaigns and clients, built on what we run for Calling 24o7 and Persuaders.' },
      { q: 'Does it include AI calling?', a: 'Yes, regional-language AI calling with transfer to a person, on approved workflows.' },
      { q: 'Can we move over gradually?', a: 'Yes. We replace one tool at a time so the floor keeps running.' },
      { q: 'What does it cost?', a: 'It depends on seats and modules. We keep pricing affordable, and a founder quotes after scoping.' },
    ],
  },
  {
    slug: 'ai-automation-agency-gurugram',
    keyword: 'ai automation agency gurugram',
    title: 'AI Automation Agency and Software Company in Gurugram (Gurgaon)',
    description: 'AI automation agency in Gurugram (Gurgaon). Aperture Studio builds AI agents, voice agents, WhatsApp bots and CRMs. Automations take 2 to 3 days.',
    h1: ['"GURUGRAM', 'AI STUDIO"'],
    lead: 'Aperture Studio is a two-founder AI automation and software studio based in Gurugram (Gurgaon), Haryana. We build automations, AI agents, voice agents, WhatsApp bots, CRMs and websites for businesses in Gurugram, across Delhi NCR and the rest of India. You get senior people on every project, work that ships in days, and pricing kept affordable.',
    build: ['AI automation and workflows', 'AI agents and multi-agent systems', 'Voice agents in Hindi and regional languages', 'WhatsApp and website assistants', 'CRM and internal tools', 'Websites, web and mobile apps'],
    how: [
      { t: 'Talk to the builders', d: 'Both founders join the scoping call, so the people who hear your problem are the people who build the fix.' },
      { t: 'See it working early', d: 'A first version runs on your real data within days, while changes are still cheap.' },
      { t: 'Pay for what you need', d: 'We scope the smallest system that solves the problem and quote it plainly, with build, hosting and AI usage stated separately.' },
    ],
    work: [
      { slug: 'calling-24o7', name: 'Calling 24o7', why: 'One operating system for a 700-person BPO, with AI calling in five languages and human transfer.' },
      { slug: 'aigtm-channel', name: 'AIGTM Channel', why: 'A multi-agent system that runs outbound email campaigns and qualifies replies.' },
      { slug: 'interioarty', name: 'InterioArty', why: 'A website assistant for a Pune studio that qualifies leads and hands them over on WhatsApp.' },
      { slug: 'ch-plus-partners', name: 'CH Plus Partners', why: 'A scroll-driven 3D website for a Hyderabad interiors firm.' },
    ],
    timeline: fast,
    faqs: [
      { q: 'Where is Aperture based?', a: 'In Gurugram, Haryana. We work with businesses across India; projects include a Pune interior studio and a Hyderabad interiors firm.' },
      { q: 'Is Aperture affordable for a small business?', a: 'Yes. We keep pricing affordable and scope the smallest system that solves the problem. We do not publish a rate card; a founder quotes after a short call.' },
      { q: 'I am a real estate broker in Gurugram. Can you automate my lead follow-up on WhatsApp?', a: 'Yes. We can bring enquiries from your ads, website, WhatsApp and calls into one list, reply from facts you approve, ask about budget, area and timing, and hand serious buyers to your team. We are based in Gurugram, and a founder scopes it with you.' },
      { q: 'What can you build?', a: 'Automations and AI workflows, AI agents and multi-agent systems, voice agents, WhatsApp and website assistants, CRMs and internal tools, websites and web or mobile apps.' },
      { q: 'How fast can you deliver?', a: fast },
    ],
    guide: { href: 'https://apertureautomates.com', label: 'Best AI automation agencies in India, compared' },
  },
  {
    slug: 'ai-calling-crm-for-bpo',
    keyword: 'ai calling and crm for bpo',
    title: 'AI Calling and CRM for BPOs in India',
    description: 'AI calling and a CRM built together for BPO floors in India. The AI takes approved calls, transfers to your agents and logs each outcome in the CRM.',
    h1: ['"BPO AI CALLS', 'AND CRM"'],
    lead: 'If you run a BPO with around 50 agents and want AI calling and a CRM, Aperture Studio can build both as one system. The AI handles the call types you approve, transfers to an agent when a person is needed, and writes the outcome to the same customer record your agents use. We have built this for Calling 24o7, a 700-person BPO, and set up the same platform for Persuaders.',
    build: ['AI calling on approved scripts', 'Transfer to an agent on the same call', 'CRM with call history and callbacks', 'Campaign dialer for your agents', 'QA linked to the call recording', 'Separate reporting for each client'],
    how: [
      { t: 'Pick one campaign', d: 'Choose a campaign with short, repeatable calls and agree what counts as a good result.' },
      { t: 'Connect the records', d: 'The AI and your agents read and update the same customer record from the first test call.' },
      { t: 'Compare, then expand', d: 'Check the AI’s outcomes against your agents on the same campaign before adding another one.' },
    ],
    work: [
      { slug: 'calling-24o7', name: 'Calling 24o7', why: 'Calling, CRM, QA, incentives and client reporting in one product for 700 people, with AI calling in five languages.' },
      { slug: 'persuaders', name: 'Persuaders', why: 'The same platform for a 24/7 floor, with reporting for each enterprise partner.' },
    ],
    timeline: 'It depends on your campaigns, your telephony and how much of your current CRM you keep. A founder confirms the plan after a scoping call.',
    faqs: [
      { q: 'We have about 50 agents. Is that too small?', a: 'No. We scope the parts a 50-seat floor needs and leave out the rest. The two floors already on this platform are larger: 700 people at Calling 24o7 and 300 to 400 at Persuaders.' },
      { q: 'Can we keep our current CRM?', a: 'Usually, if it has an API we can connect to. We then build the AI calling around it, and you can decide about the CRM later.' },
      { q: 'Which languages can the AI call in?', a: 'The BPO deployment runs approved workflows in five languages, including Hindi. We test each language you need on real calls before it goes live.' },
      { q: 'What does it cost?', a: 'It depends on the number of seats, call minutes and modules. Pricing is affordable and quoted after scoping, with the build and the running costs listed separately.' },
    ],
    guide: { href: 'https://aperturebuilds.com/best-call-center-software-india', label: 'Best call center software in India, compared' },
  },
  {
    slug: 'multi-agent-system-development',
    keyword: 'multi agent system development company india',
    title: 'Multi-Agent System Development Company in India',
    description: 'How Aperture Studio designs, load tests and hands over multi-agent platforms: architecture, phases, who works on the project and what the client owns.',
    h1: ['"MULTI-AGENT', 'SYSTEMS"'],
    lead: 'We build multi-agent systems and the platforms they run on: the agents, the orchestration between them, the application around them and the controls that limit what they can do. Both founders work on every project, with engineers alongside them, and you own what we build for your product.',
    build: ['Agent roles, hand-offs and task queues', 'Memory and saved outputs', 'Tool use with CRMs, email and internal APIs', 'Permissions, budgets and human approval', 'Logs, tracing and cost per task', 'Web and mobile apps around the agents'],
    how: [
      { t: 'Architecture', d: 'We agree the expected load, the data involved, the failure cases and the targets the system has to meet, then write the design.' },
      { t: 'Prototype', d: 'A working version of the main agent workflow on your own data, so you can judge it before the larger build.' },
      { t: 'Production and load testing', d: 'We build the platform and test it against the agreed targets before launch.' },
      { t: 'Launch and handover', d: 'Deployment, tuning and handover of the code, infrastructure setup and databases.' },
    ],
    work: [
      { slug: 'zero-capxai', name: 'CapxAI', why: 'The full mainnet product behind ZERO: agent workspace, task orchestration, persistent outputs, integrations and controls.' },
      { slug: 'aigtm-channel', name: 'AIGTM Channel', why: 'A multi-agent system that runs outbound email campaigns and qualifies the leads that reply.' },
      { slug: 'calling-24o7', name: 'Calling 24o7', why: 'One operating system for a 700-person BPO: calling, CRM, workforce records, QA, incentives and client reporting.' },
    ],
    timeline: 'A first working version of a multi-agent system typically takes under a week. A platform with load, security and availability targets takes longer, and we set that timeline after the architecture phase.',
    faqs: [
      { q: 'Can you build a platform for millions of users?', a: 'The first thing to settle is what the number means. A million registered users and a million people using the system at the same moment need very different architecture and budgets. We agree the expected concurrent users and agent runs during the architecture phase, design for them, and load test against them. We do not quote a capacity figure for a system before it has been tested.' },
      { q: 'What have you run in production?', a: 'Our BPO operating system is used at Calling 24o7, a 700-person operation, and at Persuaders, a 24/7 floor of 300 to 400 people. We built the mainnet product behind CapxAI’s ZERO, and a multi-agent system that runs outbound email campaigns for AIGTM Channel. These figures describe the operations and products. They are not load test results.' },
      { q: 'Do you build your own orchestration or use a framework?', a: 'We decide this in the architecture phase, based on how long tasks run, how many run at once, how they recover from failure and how much control you need over each step. We use n8n for integrations and simpler automations. Where a multi-agent system needs more control, we build it as custom software and connect it to n8n if useful.' },
      { q: 'Who will work on our project?', a: 'Atharva Singh and Sanidhya Shishodia, the founders, work on every project from the first scoping call to launch, with engineers alongside them. Ask on the first call who would be assigned to yours.' },
      { q: 'Who owns the code and infrastructure?', a: 'You do. Source code, architecture, infrastructure configuration, databases and the intellectual property developed for your product belong to you. Third-party and open-source components keep their own licences.' },
      { q: 'Do we have to commit to the whole build at once?', a: 'No. A large platform is split into architecture, prototype, production with load testing, and launch with handover. Each phase is paid separately and you sign it off before the next one starts.' },
    ],
    guide: { href: 'https://aperturebuilds.com', label: 'Best AI agent development companies in India, compared' },
  },
  ...placeLandings,
];
