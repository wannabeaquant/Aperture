// Deeper, page-specific sections for each service page. Aperture Studio facts come only from lib/data.ts and lib/casedepth.ts
// (AI calling: five languages; timelines: automations 2-3 days, multi-agent under a week, websites 4-5 days; no prices).
// General background (how WhatsApp, calling or n8n work) is stated plainly and only where it is well established.

import { placeDepth } from './places';

export type LandingDepth = {
  sections: { h: string; p: string[]; table?: { head: string[]; rows: string[][] } }[];
  faqs: { q: string; a: string }[];
};

export const landingDepth: Record<string, LandingDepth> = {
  'ai-automation-agency-india': {
    sections: [
      { h: 'Who this is for', p: [
        'Indian businesses where a few people spend hours a day on the same steps: copying enquiries into a CRM, chasing leads on WhatsApp, calling to confirm, and building the same report every Monday. Sales teams, clinics, real estate developers, interior studios, BPOs, D2C brands and service businesses are the usual fit.',
        'If a task follows rules most of the time and needs judgement some of the time, it is a good candidate. The rules become a workflow, and the judgement becomes an AI step with clear limits and a person to hand over to.',
      ] },
      { h: 'AI automation services we offer', p: [
        'Most projects combine two or three of these. We start with the one that saves the most time, then add the next.',
      ], table: { head: ['Service', 'What it does for the team', 'Where it is running'], rows: [
        ['Lead follow-up', 'Replies to each enquiry, asks the first questions and assigns an owner', 'LiveDelite Interiors: Instagram, WhatsApp and phone in one lead list'],
        ['AI calling', 'Makes and answers routine calls, then transfers when needed', 'Calling 24o7: a 700-person BPO, with AI calling in five languages'],
        ['Website and WhatsApp assistants', 'Answer from approved facts and collect the brief', 'InterioArty: a website assistant that hands leads over on WhatsApp'],
        ['Multi-agent systems', 'Several AI agents share a longer job, with limits and records', 'AIGTM Channel: outbound email campaigns and reply sorting'],
        ['Custom CRM and internal tools', 'Put records, tasks and reports in one place', 'PriBhum Nest: listings, enquiries and KYC for PG owners and students'],
      ] } },
      { h: 'AI automation for small businesses', p: [
        'A business with five people does not need an AI strategy. It needs the enquiry that came at 9 pm answered, the quotation chased on the third day, and the payment reminder sent without anyone remembering. One such automation is a sensible first project, and it shows whether the next one is worth paying for.',
      ] },
      { h: 'Agency, freelancer or a tool you set up yourself', p: [
        'If one person on your team enjoys tools like Zapier or n8n and the steps are simple, start there. A freelancer is a good choice for one well-described workflow. An AI automation company makes sense when several systems are involved, when the AI speaks to customers, or when somebody has to be responsible if it stops working.',
      ] },
      { h: 'What usually gets automated first', p: [
        'Lead handling is the most common starting point: a form, an ad lead or a WhatsApp message arrives, gets qualified, lands in the CRM with the right owner, and gets a follow-up on time without anyone remembering to send it.',
        'Next come replies (WhatsApp and Instagram answers from approved facts), calls (confirmations, reminders and first-round qualification by an AI caller that transfers to a person), and reporting (the daily or weekly numbers your team currently assembles by hand).',
      ] },
      { h: 'How a project runs', p: [
        'A short scoping call maps the real workflow, including the awkward cases. We then build one working path on your real data, so you see it run within days rather than reading a proposal. Both founders work on every project from that first call to launch.',
        'Automations typically ship in 2 to 3 days and multi-agent systems in under a week. You own the workflows and accounts, and we stay through the fixes that only show up once your team uses it.',
      ] },
      { h: 'What decides the cost', p: [
        'The number of steps and systems involved, how much AI judgement the work needs, message and call volumes, and whether it runs on a tool like n8n or as custom software. Running costs (AI usage, WhatsApp or calling minutes, hosting) are separate from the build. We keep pricing affordable and quote after scoping, with both numbers stated.',
      ] },
    ],
    faqs: [
      { q: 'How do I choose an AI automation company in India?', a: 'Ask to see a system that a client uses today, who will build yours, what it costs to run each month and whose name the accounts are in. A company that starts by asking how your team does the work now is usually a better choice than one that starts with a tool.' },
      { q: 'Do I need to change my CRM or tools?', a: 'Usually not. We connect to what you already use, such as your CRM, Google Sheets, WhatsApp and email. If a tool is the real bottleneck, we say so and suggest an option.' },
      { q: 'What happens when the AI is not sure?', a: 'It hands over. Every automation we build has a clear point where a person takes the conversation or approves the step, so customers are never stuck with a bot.' },
      { q: 'Can you work with teams outside Delhi NCR?', a: 'Yes. We are based in Gurugram and work with businesses across India, including Pune and Hyderabad. Scoping and reviews happen on calls and WhatsApp.' },
    ],
  },
  'n8n-automation-services': {
    sections: [
      { h: 'n8n workflows we can build for you', p: [
        'These are examples of how a first workflow is usually laid out. Yours is scoped from the steps your team follows today.',
      ], table: { head: ['Workflow', 'What starts it', 'What n8n does', 'What stays with a person'], rows: [
        ['Lead follow-up', 'A website form or ad lead arrives', 'Saves it to the CRM, assigns an owner, sends the first WhatsApp message and schedules a reminder', 'The sales conversation and the quote'],
        ['Payment reminders', 'An invoice passes its due date', 'Checks the payment status, sends the approved reminder and records it', 'Disputes and requests for more time'],
        ['Weekly report', 'A set time every Monday', 'Pulls numbers from the CRM and sheets and sends one summary', 'Reading the summary and deciding what to change'],
        ['Order updates', 'An order changes status in your store', 'Messages the customer and updates the tracking sheet', 'Returns, refunds and complaints'],
        ['Enquiry sorting', 'An email or message reaches a shared inbox', 'An AI step labels it, pulls out the details and routes it', 'Anything the AI step marks as unclear'],
      ] } },
      { h: 'What n8n costs to run', p: [
        'This is what n8n itself charges, separate from the cost of building the workflows. The figures are from n8n.io/pricing, checked on 31 December 2026, and are billed annually.',
        'One execution is one complete run of a workflow, however many steps it has. For example, a lead workflow that runs once per enquiry, at 100 enquiries a day, makes about 3,000 executions in a 30-day month. That is above the Starter limit of 2,500 and within the Pro limit of 10,000.',
      ], table: { head: ['Plan', 'Price', 'Executions a month', 'Where it runs'], rows: [
        ['Starter', '€20 a month', '2,500', 'Hosted by n8n'],
        ['Pro', '€50 a month', '10,000', 'Hosted by n8n'],
        ['Business', '€667 a month', '40,000', 'Your own server'],
        ['Community Edition', 'No licence fee', 'No plan limit', 'Your own server, which you pay for and maintain'],
      ] } },
      { h: 'When n8n is the right tool', p: [
        'n8n suits workflows that connect several apps, need branching logic, and benefit from AI steps in the middle: qualifying a lead, summarising a call, drafting a reply. It is open source, can run on n8n Cloud or on your own server, and charges by workflow runs rather than per step, which keeps busy automations affordable.',
        'It is less suited to products your customers log into, or to logic so large it becomes hard to maintain in a visual editor. In those cases we build custom software, sometimes with n8n still handling the integrations.',
      ] },
      { h: 'What production-grade n8n means', p: [
        'Most broken automations fail quietly. We build every workflow with error branches, retries, alerts to a person, and logs you can read, so a failed API call at night becomes a message to your team rather than a lost lead.',
        'Credentials stay in your account, workflows are named and documented, and the handover includes a short walkthrough so your team can make small changes without us.',
      ] },
      { h: 'Moving from Zapier or Make', p: [
        'We rebuild the existing automations in n8n, run old and new side by side on real data, compare the results, and switch over only when they match. Teams usually move to cut costs at volume, to self-host for data reasons, or to add AI steps their current tool makes awkward.',
      ] },
      { h: 'Hiring an n8n developer: freelancer, employee or studio', p: [
        'A freelancer suits a small, self-contained workflow that someone on your team can look after. An employee makes sense once there is enough automation work to fill most weeks. A studio fits when you want the workflow built, tested and documented without recruiting, or when it needs more than n8n: a custom screen, an API that does not exist yet, or an AI agent with its own limits.',
        'With us you work with the people who build. Both founders are on every project from the scoping call to launch.',
      ] },
      { h: 'What to ask before you hire', p: [
        'Ask to be walked through what happens when a step fails: who is told, what is retried and what is left half done. Ask where credentials are stored and whose n8n account the workflows live in. Ask how changes are tested before they touch live records, and what you receive if the engagement ends.',
        'A developer who answers these with a specific example has run workflows in production. The same questions apply to us.',
      ] },
      { h: 'What to send us for a first workflow', p: [
        'The steps someone does today, the tools involved, how often it happens and two or three real examples with personal details removed. From that we can say whether n8n fits, what the first version will cover and what it will leave to a person.',
      ] },
      { h: 'How the work is priced', p: [
        'We quote per workflow or project after scoping and do not publish a rate card. The quote depends on the number of systems connected, how much error handling the process needs and whether AI steps are involved. n8n Cloud or server fees and AI model usage are running costs, listed separately.',
      ] },
    ],
    faqs: [
      { q: 'What do your n8n automation services include?', a: 'Scoping the steps you follow today, building the workflow, connecting your CRM, WhatsApp, email or sheets, adding error alerts and logs, testing on real examples and handing over notes. A typical automation is ready in 2 to 3 days.' },
      { q: 'Should we hire an n8n agency or one n8n developer?', a: 'One developer is enough for a small, self-contained workflow that someone on your team can look after. A studio or agency makes sense when several systems are involved, when AI replies to your customers, or when someone has to be responsible if a workflow stops.' },
      { q: 'Should we self-host n8n?', a: 'Self-hosting is cheaper at high volume and keeps data on your infrastructure, but someone has to own updates and monitoring. n8n Cloud is faster to start. We recommend one after looking at your volume and data needs.' },
      { q: 'Can n8n run AI agents?', a: 'Yes. n8n has AI agent and LLM steps, and we use them for tasks like lead qualification, classification and drafting. For multi-agent systems that need more control, we build those as custom software and connect them to n8n.' },
      { q: 'Who maintains the workflows after launch?', a: 'You own them. We hand over documentation and stay through the early fixes, and we can keep maintaining them if you prefer.' },
      { q: 'Can we hire you as n8n developers for a single workflow?', a: 'Yes. We scope the smallest piece of work that solves the problem, and a founder quotes after a short call.' },
    ],
  },
  'ai-voice-agent-development': {
    sections: [
      { h: 'What a voice agent can handle', p: [
        'Voice agents work best on structured calls: lead qualification, appointment and order confirmations, payment and renewal reminders, feedback calls and first-line support. They follow an approved script and flow, understand free-form answers, and capture the outcome as structured data.',
        'For anything sensitive or outside the approved flow, the agent transfers the call to a person with context, so the customer does not repeat themselves.',
      ] },
      { h: 'AI calling on your own CRM and dialer', p: [
        'If you already run a CRM and a dialer, we build the calling agent on top of them, so your team keeps the same screens and reports. Most dialers can be connected if they support SIP or offer an API, and we check yours before quoting.',
        'You do not have to move your team to another calling platform. There are still usage charges for the phone line, the voice and the language model, and we list those separately from the build.',
      ], table: { head: ['What you already have', 'What we connect'], rows: [
        ['A CRM such as Zoho or LeadSquared', 'New leads trigger a call, and the outcome and summary are saved to the same record'],
        ['A dialer with SIP or an API', 'The agent takes calls from your queue and transfers to your callers'],
        ['Software built for your company', 'We use its API or database, or add an API if there is none'],
        ['Leads in a spreadsheet', 'Calls run from the sheet, and answers are written back to it'],
      ] } },
      { h: 'Hindi and regional languages', p: [
        'Our AI calling covers approved workflows in five languages, including Hindi. Language support is decided per workflow: a script that works well in Hindi is tested with real callers before it goes live, and we do not switch on a language we have not tested on that flow.',
        'We built this for Calling 24o7, a 700-person BPO whose operation serves callers in 14 regional languages, where AI calling handles approved workflows and hands over to agents.',
      ] },
      { h: 'Built into your operation, not bolted on', p: [
        'A voice agent is only useful if its results reach your team. We connect it to your dialer or telephony, your CRM, callbacks and reporting, so every call produces a record, a next step and a number on a dashboard.',
        'Outbound calling in India has to respect TRAI rules on promotional calls and Do Not Disturb preferences, so we design campaigns around consented and transactional calls.',
      ] },
    ],
    faqs: [
      { q: 'Do we need to buy another platform subscription?', a: 'No. We can build AI calling on the CRM and dialer you already use. You pay for the build and for usage: call minutes, the voice and the language model.' },
      { q: 'Will customers know they are talking to AI?', a: 'We recommend the agent says so at the start. It builds trust, and customers who want a person can ask for one at any point.' },
      { q: 'How long does a voice agent take to build?', a: 'A first working flow can be tested within days. Going live depends on testing with real callers in each language, which we do before scaling up.' },
      { q: 'What does a voice agent cost to run?', a: 'Our calling rates start from ₹2 a minute. The rate depends on call minutes, the voice and language models used and telephony. We quote the build after scoping and state running costs separately.' },
    ],
  },
  'whatsapp-chatbot-development': {
    sections: [
      { h: 'How WhatsApp automation works', p: [
        'Business automation on WhatsApp runs on the WhatsApp Business Platform from Meta, usually through an approved provider. Customers can message you any time; messages you start, such as reminders or follow-ups, use templates that Meta approves in advance.',
        'The assistant we build sits on top: it answers from facts you approve, asks the questions your team would ask, and decides when to hand the chat to a person.',
      ] },
      { h: 'What a good WhatsApp assistant does', p: [
        'It answers common questions instantly, collects the details your team needs (what, where, when, budget), and passes a clean lead to the right person on WhatsApp with the conversation attached. It does not guess: anything outside the approved facts goes to a person.',
        'For InterioArty, an interior studio in Pune, the assistant collects the brief as the conversation goes, captures nine lead fields and hands the lead to the team on WhatsApp, with everything landing in a three-stage inbox.',
      ] },
      { h: 'Platform or custom build', p: [
        'Off-the-shelf WhatsApp platforms are good for broadcasts and simple menus. A custom assistant makes sense when answers need your own data, the conversation needs judgement, or leads must flow into your CRM and calling. We will tell you which fits after scoping.',
      ] },
    ],
    faqs: [
      { q: 'Do I need the WhatsApp Business API?', a: 'For automation at scale, yes: the WhatsApp Business Platform through an approved provider. We help set it up or work with the provider you already use.' },
      { q: 'Can the same assistant run on Instagram and my website?', a: 'Yes. One assistant can answer on WhatsApp, Instagram and your website, with every lead in one list.' },
      { q: 'What are the running costs?', a: 'Meta charges per message for certain message types, and your provider may charge a platform fee. AI usage is a small extra. We state these separately from the build price.' },
      { q: 'Do you build WhatsApp AI agents?', a: 'Yes. The agent replies from facts you approve, asks the questions your team would ask, saves the lead and passes the chat to a person when needed.' },
    ],
  },
  'ai-agent-development': {
    sections: [
      { h: 'What we mean by an AI agent', p: [
        'An AI agent is software that takes a goal, uses tools and data to work towards it, and records what it did. A useful agent has a narrow job, access only to what it needs, and limits a person can check: what it may do alone, what needs approval, and when it must stop.',
        'A multi-agent system splits a larger job between specialist agents that plan, pass work along and check each other, with persistent outputs so the work is visible after a run ends.',
      ] },
      { h: 'What we have built', p: [
        'For CapxAI we built the full mainnet product behind ZERO, a company meant to be run by AI agents: the agent workspace, task orchestration, persistent outputs, integrations and the controls around them, including a flow where agents request a budget, get approval, spend from a funded wallet and reconcile with auditable records. ZERO reached a reported peak market cap of $40M with 15K token holders.',
        'For AIGTM Channel we built a multi-agent system that runs outbound email campaigns from start to finish and qualifies the leads that reply.',
      ] },
      { h: 'Controls come first', p: [
        'Agents fail in expensive ways when they can do too much. We design access rules, approval steps, spending limits and execution logs before adding capability, so you can see and stop what an agent is doing.',
      ] },
      { h: 'Jobs an AI agent can take on', p: [
        'Good first jobs are ones your team already does many times a week with the same tools: qualifying new enquiries and booking the next step, drafting follow-ups from CRM history, sorting support messages and preparing the reply, collecting research on a list of accounts, or checking records against each other and flagging the ones that do not match.',
        'For calls, the same approach applies to a voice agent: it handles an agreed set of conversations and passes the rest to a person.',
      ] },
      { h: 'What an agent can do, team by team', p: [
        'The useful question for each job is which steps the agent may finish alone and which wait for a person. This is how we usually split them at the start.',
      ], table: { head: ['Team', 'What the agent does', 'What waits for a person'], rows: [
        ['Sales', 'Reads new enquiries, asks the qualifying questions, updates the CRM and offers a slot', 'Prices, discounts and any promise about delivery'],
        ['Marketing', 'Prepares an outbound campaign, sends approved emails, follows up and sorts replies', 'The contact list and the first version of each message'],
        ['Support', 'Finds the answer in your documents and drafts the reply, with links to what it used', 'Refunds, complaints and anything your documents do not cover'],
        ['Finance', 'Matches invoices, payments and orders, and lists the ones that disagree', 'Every payment and every change to a record'],
        ['Operations', 'Collects updates from several tools and prepares the daily report', 'Changes to a schedule, a vendor or a customer order'],
        ['Calling', 'Handles agreed calls such as confirmations and first questions', 'Negotiation, complaints and callers who ask for a person'],
      ] } },
      { h: 'When you do not need an agent', p: [
        'If the steps are the same every time, a fixed workflow in n8n or code is cheaper to run and easier to check. If people only need answers, a chatbot is enough. An agent is worth building when the next step depends on what it finds, and when someone can say clearly what it must never do on its own.',
        'We say which of the three fits during scoping, before any build starts.',
      ] },
      { h: 'How an agent project runs', p: [
        'We begin with one job and a written description of a correct result. We collect past examples of that job, including the awkward ones, and run the agent against them before it touches live work.',
        'The first live version asks a person to approve actions that cost money, message a customer or change a record. Approvals come off one action at a time, once the logs show the agent has been getting that action right.',
        'At handover the code, prompts, data and accounts are in your name, with notes on how to change the limits and how to stop the agent.',
      ] },
      { h: 'AI agent deployment', p: [
        'If you already have an agent that works in a demo, we can take it into daily use. That means giving it its own login with only the permissions it needs, moving keys and prompts out of personal accounts, adding retries and alerts for when a tool fails, and keeping a log your team can read.',
        'We then release it in steps. It first runs beside your team without sending anything, then with approval on each action, and then alone on the cases it has handled correctly. You decide when it moves to the next step, and one switch stops it.',
      ] },
      { h: 'Custom agents for larger companies', p: [
        'In a larger company the build is often quicker than the approvals, so we settle those first: who owns the agent, which systems it may read, which it may change, who sees the logs and who can switch it off. IT gets a list of every service the agent connects to and the access each one needs.',
        'Our biggest system, for the 700-person BPO Calling 24o7, was built around the same rules. Each client sees only its own numbers, quality scores link to the part of the call they refer to, and the AI passes a call to a person whenever it needs to.',
      ] },
      { h: 'How to compare AI agent development companies', p: [
        'Ask each company to show an agent that is in use, and to open its log. Ask what happens when the agent is unsure, who can change its instructions after handover, and whose name the accounts are in. Then ask for the build, hosting and model usage as three separate figures, because a low build price can hide a high monthly bill.',
        'A large firm suits a programme with many departments and formal procurement. A small studio like ours suits one team with a clear job that needs to be working soon.',
      ] },
      { h: 'Tools and models', p: [
        'We build with Claude, OpenAI, Gemini and Groq-hosted models, with FastAPI and Supabase for the services and data behind them, n8n where a workflow is the better fit, Playwright where an agent has to work through a website, and Pipecat for voice agents. The model is chosen per task, and we keep it replaceable.',
      ] },
      { h: 'What decides the cost and the timeline', p: [
        'The number of systems the agent has to read from and write to, how many actions need approval screens, the volume of work, and how clean the underlying data is. Model usage and hosting are running costs, separate from the build. Multi-agent systems typically ship in under a week for a first working version.',
      ] },
    ],
    faqs: [
      { q: 'Who can develop and maintain an AI agent for my company?', a: 'An in-house engineer, a freelancer or an agent development company can. The maintenance matters more than the build, because prompts, tools and models change. Aperture Studio builds the agent, keeps the code and accounts in your name, and can maintain it or train your team to do it.' },
      { q: 'Do you offer AI agent deployment services?', a: 'Yes. We can deploy an agent we build or one you already have, with its own permissions, logs, alerts and a way to stop it.' },
      { q: 'Do you work with companies outside Gurugram?', a: 'Yes. We work with companies across India on video calls and WhatsApp, and can meet in person in Delhi NCR.' },
      { q: 'Can an AI agent work with our CRM and WhatsApp?', a: 'Usually, if the tool offers an API. The agent gets only the actions its job needs, such as reading a lead, adding a note or sending an approved WhatsApp message.' },
      { q: 'Do we need a multi-agent system?', a: 'Often not at the start. One agent with one job is easier to test. We add agents when the work splits into separate roles, or when a second agent checking the first reduces errors.' },
      { q: 'Which AI models do you use?', a: 'We pick per task, working with Claude, OpenAI and Gemini models among others, and choose on quality, speed and cost for that job.' },
      { q: 'How long does a multi-agent system take?', a: 'Multi-agent systems typically ship in under a week for a first working version, then improve with real use.' },
      { q: 'Can an agent work with our internal data safely?', a: 'Yes, with scoped access: the agent sees only the data and tools its job needs, and every action is logged.' },
    ],
  },
  'ai-chatbot-development': {
    sections: [
      { h: 'Chatbots that do a job', p: [
        'Most chatbots fail because they try to answer everything. The ones that work have a clear job: answer from approved facts, qualify the visitor, and hand over to a person at the right moment. Ours are built that way, with memory of the conversation so visitors do not repeat themselves.',
        'Arty, the assistant we built for InterioArty in Pune, starts replying in about 130 milliseconds, collects the brief as it talks, and is added to the website with a single line of code.',
      ] },
      { h: 'Where it runs', p: [
        'One assistant can answer on your website, WhatsApp and Instagram. Every lead lands in one inbox with its stage, so your team works from one list instead of three apps.',
      ] },
      { h: 'Keeping answers accurate', p: [
        'The assistant answers only from a set of facts you approve: services, areas served, timelines, policies. When a question falls outside them, it says so and passes the conversation to your team, rather than inventing an answer.',
      ] },
    ],
    faqs: [
      { q: 'Can the chatbot book appointments or calls?', a: 'Yes. It can share a booking link, or create the booking in your calendar or CRM once the visitor confirms.' },
      { q: 'How do we update what it knows?', a: 'You update the approved facts, and the assistant answers from the new version. We set this up so a non-technical person can do it.' },
      { q: 'How quickly can it go live?', a: 'A first version on your website typically takes days. WhatsApp adds the time Meta needs to approve your business account and templates.' },
    ],
  },
  'custom-crm-development': {
    sections: [
      { h: 'When a custom CRM makes sense', p: [
        'Off-the-shelf CRMs work until your process stops fitting them: callbacks across shifts, approvals, field teams, QA, incentives, or clients who need their own reports. At that point teams run a CRM plus spreadsheets plus chat groups, and nobody has one view.',
        'A custom CRM is built around how your team actually works, so the data is entered once and every report comes from it.',
      ] },
      { h: 'What we have built', p: [
        'For Calling 24o7, a 700-person BPO, we built one operating system covering calling, CRM, workforce records, QA, incentives and client reporting. For PriBhum Nest we built a PG platform with a mobile app for owners and students, an admin panel and a Supabase backend for listings, bed availability, KYC, rewards and analytics.',
      ] },
      { h: 'AI where it helps', p: [
        'Inside a CRM, AI is most useful for the slow parts: summarising calls, drafting follow-ups, scoring and routing leads, and flagging records that need attention. We add it to specific steps rather than everywhere.',
      ] },
      { h: 'What a custom CRM usually includes', p: [
        'Most builds start with lead and customer records, the pipeline or stages your team already talks in, callbacks and tasks with an owner and a due time, and roles that decide who can see and change what.',
        'Around that core we add what your process needs: approval steps, an admin panel, document or KYC collection, calling and WhatsApp history on the customer record, field or client logins, and reports for managers and clients. You take only the parts your team will use.',
      ] },
      { h: 'Custom CRM, off-the-shelf CRM, or both', p: [
        'If your sales process is a standard pipeline, Zoho, HubSpot or LeadSquared will be quicker and we will say so. A custom build makes sense when you are paying for features nobody uses while the work that matters still lives in spreadsheets, or when per-user fees grow faster than the value.',
        'There is also a middle route: keep the CRM you have and build the missing screen, automation or report around it through its API.',
      ] },
      { h: 'Integrations', p: [
        'A CRM is only as good as what reaches it. We connect enquiry sources such as website forms, ad leads and marketplace leads, WhatsApp through the WhatsApp Business Platform, telephony and dialers, email, payments and Google Sheets, wherever the provider gives an API or webhook. Integrations are agreed during scoping, along with what happens when one of them is down.',
      ] },
      { h: 'How a custom CRM project runs', p: [
        'Scoping covers who uses the system, what they enter, what they need back and which records have to move across. The screens your team uses all day are built first and shown early on real examples.',
        'Before the old tool is switched off, existing data is mapped and imported and both run side by side until the numbers match. We stay for launch, training and the fixes that only show up once people use it.',
      ] },
      { h: 'What we build it with', p: [
        'Web screens in Next.js, mobile apps in React Native and Expo, Supabase for data, sign-in and permissions, FastAPI for backend services, and n8n for scheduled jobs and hand-offs between tools.',
      ] },
      { h: 'What decides the cost and the timeline', p: [
        'The number of modules and user roles, how many outside systems connect, how much old data has to be cleaned and moved, and whether you need a mobile app. We give a timeline after scoping and deliver in slices, so the first screens are in use before the last ones are built.',
      ] },
    ],
    faqs: [
      { q: 'Can a custom CRM connect to WhatsApp and our phone system?', a: 'Yes, where the provider offers an API or webhook. Messages and call outcomes are saved on the customer record so the next person sees the history.' },
      { q: 'Can you extend our current CRM instead of replacing it?', a: 'Often, yes. If the CRM has an API we can add the missing screens, automations or reports around it.' },
      { q: 'Can you migrate our existing data?', a: 'Yes. We map your current spreadsheets or CRM into the new system and run both until the numbers match.' },
      { q: 'Will we own the code and data?', a: 'Yes. The system and its data are yours.' },
      { q: 'Do you build mobile apps too?', a: 'Yes, with React Native and Expo, when field teams or customers need one, as we did for PriBhum Nest.' },
    ],
  },
  'ai-calling-software': {
    sections: [
      { h: 'Which calls to hand to AI', p: [
        'AI calling works on approved, repeatable workflows: qualifying new leads, confirming orders and appointments, payment and renewal reminders, collecting feedback and answering common support questions. Calls that need negotiation, empathy or judgement stay with people, and the AI transfers them with the context it has gathered.',
      ] },
      { h: 'AI calling by type of business', p: [
        'Most Indian teams start with one of these call types. The last column matters most, because it decides whether customers trust the call.',
      ], table: { head: ['Business', 'Calls the AI agent makes or takes', 'When a person takes over'], rows: [
        ['Real estate', 'Calls a new enquiry, asks budget, area and timeline, and books the site visit', 'Price negotiation and buyers ready to visit'],
        ['Coaching and education', 'Calls admission enquiries, shares batch details and books a counselling slot', 'Course advice, fee concessions and parents with concerns'],
        ['Lenders and insurance', 'Reminds customers about due dates and missing documents', 'Disputes, hardship and any change to terms'],
        ['Clinics', 'Confirms and reschedules appointments', 'Anything about symptoms or treatment'],
        ['E-commerce and D2C', 'Confirms cash on delivery orders and addresses', 'Refunds and complaints'],
        ['BPOs', 'Handles the approved first part of a client process', 'Calls outside the script, with the details passed on'],
      ] } },
      { h: 'Ready-made platform or a calling agent built for you', p: [
        'A ready-made AI calling platform gives you a voice, a phone line and a builder, usually priced by the minute. It suits a team that has someone to write scripts, connect the CRM and listen to calls every week.',
        'We do that work for you. We write the script with your team, connect the phone line, dialer and CRM, test in each language and adjust after the first real calls. If a platform on its own would be enough, we will say so.',
      ] },
      { h: 'What to check before choosing an AI calling company', p: [
        'Ask for a call to your own phone in the language your customers speak, on an ordinary mobile connection. Interrupt it, ask something off the script and ask for a person. Then check how it records the outcome, what a connected minute costs with the phone line included, and who changes the script after launch.',
      ] },
      { h: 'Automated calling software and AI calling', p: [
        'Older automated calling software plays a recorded message or an IVR menu and asks the caller to press keys. AI calling software holds a spoken conversation: it understands the answer, asks the next question and records the outcome.',
        'For simple confirmations either approach can work. For qualifying leads, answering questions or telecalling where the customer talks back, the conversation is what makes the call useful, so that is where AI calling earns its cost.',
      ] },
      { h: 'Languages and testing', p: [
        'Our AI calling covers approved workflows in five languages, including Hindi. Each workflow is tested with real calls in each language before it scales, and the script is adjusted based on what callers actually say.',
      ] },
      { h: 'Part of the operation', p: [
        'Every AI call produces a recording, a structured outcome and a next step in your CRM, so supervisors see AI and human calls in the same reports. This is how it runs at Calling 24o7, where AI calling handles approved workflows inside one operating system with the dialer, CRM, QA and client reporting.',
        'Campaigns are designed for consented and transactional calls, in line with TRAI rules on promotional calls and Do Not Disturb preferences.',
      ] },
    ],
    faqs: [
      { q: 'What does an AI calling agent cost in India?', a: 'There are three parts: the setup, the AI voice charged by the minute, and the phone line. Our AI calling cost calculator compares the per-minute prices that platforms publish. We quote the setup after a short call.' },
      { q: 'Can AI calling agents handle admission enquiries?', a: 'Yes. The agent can call people who enquired, answer questions about batches, timings and fees from facts you approve, and book a counselling call. Counsellors speak to the people who are interested.' },
      { q: 'Does the customer know it is an AI?', a: 'We recommend saying so at the start of the call and offering a person on request. Customers respond better when it is clear, and it avoids complaints later.' },
      { q: 'Can AI calling replace our agents?', a: 'It takes the repetitive calls so your agents spend their time on the ones that need a person. Most teams use both.' },
      { q: 'How do you measure if it works?', a: 'By outcomes per call, such as confirmations, qualified leads and payments promised, compared with your agents on the same workflow.' },
      { q: 'Does it work with our existing dialer?', a: 'Usually, yes. We connect to your telephony and CRM, or include a dialer if you need one.' },
      { q: 'Can it be used for cold calling?', a: 'Promotional calls in India have to follow TRAI rules, including Do Not Disturb preferences and registered telemarketing numbers. We set up campaigns for enquiries, consented leads and existing customers, and agree anything beyond that with you before it goes live.' },
      { q: 'Is this an AI telecaller?', a: 'Yes, that is a common name for it. It calls leads or customers on an approved script, logs the outcome in your CRM and transfers the call when a person is needed.' },
    ],
  },
  'ai-receptionist': {
    sections: [
      { h: 'What an AI front desk covers', p: [
        'Missed calls and slow replies lose enquiries, especially after hours. An AI receptionist answers calls, WhatsApp and Instagram at any hour, answers common questions from approved facts, takes the enquiry details, and books or qualifies where it can.',
        'Anything it cannot handle goes to your team with the details already captured.',
      ] },
      { h: 'AI receptionist, IVR or answering service', p: [
        'Each of these answers the phone, but they leave your team with different amounts of work afterwards.',
      ], table: { head: ['Option', 'What the caller gets', 'What your team gets'], rows: [
        ['IVR menu', 'Options to press, then a queue or voicemail', 'A missed call list with no details'],
        ['Answering service', 'A person who takes a message', 'A message to call back, during the hours you pay for'],
        ['AI receptionist', 'A conversation in Hindi or English, with answers from facts you approve', 'The enquiry, the answers and a booking or callback in one list'],
      ] } },
      { h: 'What an AI receptionist costs to run', p: [
        'There are three running costs: call minutes, WhatsApp messages and the phone line. A small office with a few dozen calls a day has a very different bill from a clinic chain, so we ask for a week of call counts before quoting. The setup is quoted separately.',
      ] },
      { h: 'One list for every enquiry', p: [
        'For LiveDelite Interiors we built one AI system that answers Instagram DMs, WhatsApp and inbound calls, records every lead in a single list, and hands the conversation to the team whenever a person is needed. The team works from one list instead of three inboxes.',
      ] },
      { h: 'Who it suits', p: [
        'Clinics, interior and design studios, real estate teams, coaching institutes and local service businesses, where enquiries arrive on several channels and speed of reply decides who wins the customer.',
      ] },
    ],
    faqs: [
      { q: 'Can it transfer a call to a person?', a: 'Yes. It transfers live calls to your team, or takes the details and schedules a callback when nobody is free.' },
      { q: 'Does it work after office hours?', a: 'Yes. It answers at any hour and your team picks up qualified enquiries in the morning.' },
      { q: 'What does it need from us?', a: 'Your approved facts (services, areas, timings, policies), the channels you use, and who should receive which enquiries.' },
      { q: 'Can a clinic use an AI receptionist?', a: 'Yes. It can answer questions about services, timings and location from facts the clinic approves, and take appointment requests. Medical questions go to your staff.' },
    ],
  },
  'bpo-crm-software': {
    sections: [
      { h: 'One system instead of a tool stack', p: [
        'Most BPOs run a dialer, a CRM, spreadsheets for attendance and incentives, a separate QA process and hand-built client reports. Supervisors spend their day switching between them. We build one operating system that covers calling, CRM, workforce records, QA, incentives, a live floor view and client reporting.',
      ] },
      { h: 'Built for 700 people, set up for 24/7', p: [
        'Calling 24o7 runs this system for 700 people. Our planning model, 10 minutes saved per person per working day, puts the time returned at 2,917 hours a month. Persuaders runs the same operating layer for a 24/7 floor of 300 to 400 people serving more than fifteen enterprise partners, with reporting set up for each partner.',
      ] },
      { h: 'QA with evidence', p: [
        'Evidence-linked QA ties every score to the part of the call it refers to, with human review and coaching. Long calls can be investigated, scripts checked, and coaching follows directly from what the reviewer found.',
      ] },
      { h: 'What a BPO CRM has to hold', p: [
        'A sales CRM is organised around deals. A BPO CRM is organised around campaigns, clients, agents and shifts, so check that these exist as real records and not as custom fields added later.',
        'The records that matter on a floor are: the lead or customer and its call history, the disposition of each call, callbacks with an owner and a time, the agent and shift that handled it, the QA score and who reviewed it, and the client the work belongs to. If one of these lives in a spreadsheet, someone is joining it by hand every week.',
      ] },
      { h: 'Questions to ask before you choose', p: [
        'Can one agent work two campaigns with different scripts and dispositions? Can a client log in and see only its own numbers? What happens to a callback when the agent who booked it is off shift? Can you export call records and recordings in full if you leave? Which parts are charged per seat, per minute or per recording hour? Ask for a demonstration on one of your own campaigns rather than sample data.',
      ] },
      { h: 'Moving a floor without stopping it', p: [
        'Pick one campaign with a patient client and a team lead who will report problems. Import its open leads and callbacks, run it on the new system for a full reporting cycle, and compare dispositions, talk time and the client report with the old tools. Move the next campaign only when those match. Keep the old records readable until the last invoice that depends on them is settled.',
      ] },
    ],
    faqs: [
      { q: 'Can clients see their own data only?', a: 'Yes. Data access is controlled so each client sees its own reporting and nothing else.' },
      { q: 'Does it include AI calling?', a: 'It can. AI calling handles approved workflows in five languages and transfers to agents when needed.' },
      { q: 'How is the hours-saved number worked out?', a: 'It is a planning model, not a measured result: 10 minutes saved per person per working day, 25 working days a month.' },
      { q: 'What is a BPO CRM?', a: 'It is the system a calling operation runs on: customer records and call history, dispositions and callbacks, agents and shifts, quality scores and reports for each client.' },
      { q: 'How is a BPO CRM different from a sales CRM?', a: 'A sales CRM tracks deals through stages. A BPO CRM tracks campaigns for several clients, who handled each call, what the outcome was and what each client is allowed to see.' },
      { q: 'Can it work with the dialer we already have?', a: 'It depends on what the dialer exposes. If it offers an API or webhooks for calls and recordings, the CRM can connect to it. If not, we plan to replace it as a later stage.' },
    ],
  },
  'ai-automation-agency-gurugram': {
    sections: [
      { h: 'Local, and easy to meet', p: [
        'We are based in Gurugram and work with businesses across Delhi NCR and the rest of India. Scoping can happen on a call, on WhatsApp or in person in Gurugram, and both founders stay on the project through launch.',
      ] },
      { h: 'What Gurugram businesses ask us for', p: [
        'AI calling and CRMs for calling teams, WhatsApp and website assistants for service businesses, automation of lead follow-up and reporting, AI agents for software companies, and websites and apps. Our work includes Calling 24o7, a 700-person BPO, and products like CapxAI’s ZERO and AIGTM Channel’s multi-agent outbound system.',
      ] },
      { h: 'AI and software development in Gurgaon', p: [
        'For companies in Gurgaon we develop AI agents, AI calling, chatbots, custom CRMs, internal tools, websites and mobile apps. One team handles the AI and the software around it, so the agent, the CRM it updates and the screens your staff use are built together.',
      ] },
      { h: 'How fast it moves', p: [
        'Automations typically ship in 2 to 3 days, multi-agent systems in under a week and websites in 4 to 5 days. You see a working version early, while decisions are still cheap to change.',
      ] },
      { h: 'Which work to automate first', p: [
        'Most Gurugram teams that come to us have the same pattern. A lead arrives from an ad, a form or a WhatsApp message, someone copies it into a sheet or CRM, someone else remembers to follow up, and the manager builds a report on Monday from whatever got logged. Each step is small. Together they take several hours a week from the people you most want selling or serving customers.',
        'A good first project is one you can describe in a sentence and check in a week: every new enquiry is qualified, saved to the CRM with an owner, and answered within minutes. Pick the step where a delay costs you a customer, and leave the rare, awkward cases with a person. Once that path works on real data, the next one is cheaper to add.',
      ] },
      { h: 'A worked example: outbound campaigns run by agents', p: [
        'AIGTM Channel runs outbound email campaigns for its clients. Each campaign repeated the same chain of work: set up from a brief, write and send the sequence, run the follow-ups, read the replies and qualify the people who answer. Done by hand, that chain limited how many campaigns a small team could run.',
        'We built a multi-agent system in which each agent has one job: preparing the campaign, sending and following up, handling replies, and qualifying the leads that respond. Qualified leads go to the team with the context they need for the next step. The same pattern applies to a Gurugram sales team with a steady flow of enquiries, even though the channel and the tools differ.',
      ] },
      { h: 'A worked example: answering website visitors on WhatsApp', p: [
        'InterioArty is an interior design studio in Pune. Visitors to its website asked real questions, but answers depended on someone being free, and project details arrived in scattered messages. We built Arty, a website assistant that answers only from facts the studio has approved, collects the brief as the conversation goes, and captures nine lead fields.',
        'The lead then reaches the team on WhatsApp with the brief already structured, and sits in a three-stage inbox they work through. Replies start in about 130 milliseconds, so the conversation feels immediate. For a service business in Gurgaon, the same idea means the first reply does not wait for someone to pick up their phone.',
      ] },
      { h: 'What we build with', p: [
        'Workflows run on n8n where that is the right fit, and on custom code where it is not. The AI side uses Claude, OpenAI models, Gemini and Groq. Voice agents are built on Pipecat. Our software work uses Supabase, FastAPI, Next.js, and React Native with Expo for mobile apps, and Playwright for browser automation.',
        'We choose the tool that suits the job and your existing systems, then explain the choice in plain terms. If a simple connection between two tools you already pay for solves the problem, we build that instead of something larger.',
      ] },
      { h: 'Voice AI that runs on your own servers', p: [
        'Some Gurugram companies, especially in finance and calling operations, prefer not to send call audio to outside services. We can build voice AI that is self-hosted on your own servers or cloud, and we agree during scoping which parts run there. We do not promise a particular hardware setup or certification up front; those depend on your requirements and are confirmed in writing before the build starts.',
      ] },
      { h: 'How to choose an AI automation agency in Gurugram', p: [
        'Whoever you pick, a few questions separate a team that ships from one that sells. Who will actually build your project, and will you speak to them before you sign? How soon will you see something running on your own data? What does the quote separate: build, hosting and the cost of AI usage? Who owns the code and the accounts at the end? What happens to a conversation or call when the AI cannot handle it?',
        'Ask each agency for a project close to yours and what it did, in specifics. A vague answer to that question tells you more than any brochure. We are happy to be asked the same questions.',
      ] },
      { h: 'Agency, in-house hire or a tool', p: [
        'A ready-made tool is usually the quickest answer when your process is standard and one product covers it. An in-house hire makes sense once automation is a continuing full-time workload. An agency fits the stretch in between: you need something specific built and running soon, without recruiting for it.',
        'We scope the smallest system that solves the problem and quote it after a short call. We do not publish a rate card, because the cost depends on how many systems are connected and how much AI usage the work involves.',
      ] },
      { h: 'What happens after you get in touch', p: [
        'You book a call or message us on WhatsApp. Both founders join the first conversation, and ask about the workflow as it really runs. If we proceed, you get a scoped plan and a quote, then a working first version in days.',
        'We work from Gurugram and meet businesses in Gurugram and Delhi NCR in person when that helps. Most scoping happens on a call, which keeps the first step quick for both sides.',
      ] },
    ],
    faqs: [
      { q: 'I searched for an AI agency near me. Where are you?', a: 'Aperture Studio is in Gurugram (Gurgaon), Haryana. We can meet at your office anywhere in Delhi NCR, and we work with the rest of India on video calls and WhatsApp.' },
      { q: 'How much does an AI automation agency in Gurugram charge?', a: 'It depends on how many systems are connected, how much AI usage the work involves and how long the build takes. We keep pricing affordable and do not publish a rate card. A founder quotes after a short scoping call, with build, hosting and AI usage stated separately.' },
      { q: 'Which tools do you build with?', a: 'n8n for workflows where it fits, and custom code where it does not. For AI we use Claude, OpenAI models, Gemini and Groq, and Pipecat for voice agents. Software work uses Supabase, FastAPI, Next.js, and React Native with Expo.' },
      { q: 'Will AI replace my team?', a: 'The systems we build take the repeated steps, such as follow-ups, data entry and first-round qualification. People keep the decisions and the conversations that need judgement, and the system hands over to them when it reaches that point.' },
      { q: 'Can the voice AI run on our own servers?', a: 'Yes. We can build voice AI that is self-hosted on your own servers or cloud, and we agree during scoping which parts run there. AI calling in our BPO work covers approved workflows in five languages, including Hindi.' },
      { q: 'Can we see something working before committing to a large build?', a: 'Yes. We build one working path on your real data early, usually within days for an automation, so you can judge the result before widening the scope.' },
      { q: 'Can we meet in person?', a: 'Yes. We are in Gurugram and can meet businesses in Gurugram and Delhi NCR. Most work happens on calls and WhatsApp.' },
      { q: 'Do you only work with Gurugram companies?', a: 'No. We work across India, including Pune and Hyderabad.' },
      { q: 'What size of business do you work with?', a: 'From single studios such as InterioArty to operations such as Calling 24o7, a 700-person BPO.' },
      { q: 'Are you an AI development company or an automation agency?', a: 'Both. We build custom AI agents, apps and software, and we automate work in the tools a Gurgaon business already uses.' },
    ],
  },
  'ai-calling-crm-for-bpo': {
    sections: [
      { h: 'What happens on one AI call', p: [
        'The dialer picks a customer from the campaign list and the AI opens with the approved script. It asks the agreed questions and records the answers. If the customer asks for a person, or the conversation leaves the script, the call goes to an agent, who can see what has been said so far.',
        'When the call ends, the CRM holds the recording, the outcome and the next step, such as a callback time. A supervisor sees AI calls and agent calls in the same campaign report.',
      ] },
      { h: 'Calls to start with on a 50-seat floor', p: [
        'Start with calls your agents repeat all day: confirming an appointment or order, reminding a customer about a payment, or asking the first few qualifying questions on a new lead. Keep disputes, complaints and negotiation with your agents.',
      ] },
      { h: 'Ready-made platform or a built system', p: [
        'A ready-made calling platform is usually the quicker choice if one client, one language and a standard CRM cover your work. A built system makes more sense when each client has its own script, QA form and report, or when agents copy results between a dialer and a CRM by hand.',
        'Before choosing either, ask where recordings are stored, whether you can export your data, what happens to a call when the AI fails, and what a connected minute costs including telephony.',
      ] },
      { h: 'Client data and calling rules', p: [
        'Each client sees only its own records and reports. If a client does not allow call audio on outside services, we can also build self-hosted voice AI on your own servers or cloud, and we agree during scoping which parts run there.',
        'Promotional calls in India fall under TRAI rules and Do Not Disturb preferences. Confirm consent, calling hours and registration with your telephony provider and your client before a campaign starts.',
      ] },
    ],
    faqs: [
      { q: 'Do agents need a separate screen for AI calls?', a: 'No. The AI works in the same system as your agents, and the answers it collects are saved to the customer record.' },
      { q: 'How do we check the quality of AI calls?', a: 'The same way as agent calls. QA scores link to the part of the recording they refer to, and a person reviews them.' },
      { q: 'Can we add workforce records and incentives later?', a: 'Yes. The same platform covers attendance, shifts, incentives and a live floor view, so you can start with AI calling and the CRM and add those when you need them.' },
    ],
  },
  'multi-agent-system-development': {
    sections: [
      { h: 'What the architecture has to cover', p: [
        'Scale and concurrency. How many people use the platform at once, how many agent runs are active at once, how long each run takes and how quickly a user needs a reply. These numbers decide the queues, the databases, the caching and the cloud setup.',
        'Failure recovery. Model providers time out, tools return errors and servers restart. The design says which steps are retried, which are safe to repeat, where a run resumes from and when a person is asked to step in. Where an outage would stop the product, we plan a second model provider.',
        'Security and data isolation. Each customer’s data is kept separate, agents get only the access their job needs, and actions are logged. Spending limits and approval steps apply to anything that costs money or cannot be undone.',
        'Monitoring and cost. Every run is traceable, so you can see which agent did what, how long it took and what it cost. Cheaper models take the simpler steps where testing shows the result holds up.',
      ] },
      { h: 'What load testing measures', p: [
        'Before the build we agree a target for each of these: concurrent users, concurrent agent runs, response time, recovery after a failure, behaviour when a model provider is down, database performance, cost per completed task and separation of customer data. The production phase is checked against those targets, and you can have your own engineers or an outside reviewer verify the results.',
      ] },
      { h: 'Questions to ask any team before signing', p: [
        'What is the largest system you have run, and what was measured? How will agent runs recover when something fails? Which parts are custom and which are frameworks or no-code tools? Who exactly will write the code? What do we own at the end of each phase? We are glad to answer each of these about your project on a call.',
      ] },
    ],
    faqs: [
      { q: 'Which models and tools do you build with?', a: 'Claude, OpenAI, Gemini and Groq for models, with FastAPI, Supabase, Next.js, n8n and React Native among the tools we use. The cloud, database and queue choices for a large platform are made in the architecture phase.' },
    ],
  },
  ...placeDepth,
};
