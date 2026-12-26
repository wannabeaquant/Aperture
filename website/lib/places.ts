// City and area pages. Each one is written around the work businesses in that place do, so no paragraph repeats on another page.
// Aperture Studio is in Gurugram: never claim a local office, a local client or a local result unless lib/data.ts names it.
// AI calling covers five languages. Never promise a regional language here: say it is tested first.
import type { Landing } from './landing';
import type { LandingDepth } from './landing-depth';

export const placeLandings: Landing[] = [
  {
    slug: 'ai-automation-agency-mumbai',
    place: 'Mumbai',
    keyword: 'ai automation agency in mumbai',
    title: 'AI Automation Agency and AI Company for Mumbai',
    description: 'AI automation, AI calling, WhatsApp chatbots and CRMs for businesses in Mumbai, built remotely by the two founders of Aperture Studio in 2 to 3 days.',
    h1: ['"MUMBAI', 'AI AGENCY"'],
    lead: 'Aperture Studio is an AI automation agency that works with businesses in Mumbai. We build lead follow-up, AI calling, WhatsApp chatbots, CRMs and apps, and an automation typically ships in 2 to 3 days. We are based in Gurugram and work with Mumbai teams on video calls and WhatsApp.',
    build: ['Follow-up on property and loan enquiries', 'AI calling with transfer to your team', 'WhatsApp and website assistants', 'CRMs, portals and dashboards', 'Reporting across branches and brands', 'Websites, storefronts and apps'],
    how: [
      { t: 'Start on a video call', d: 'Both founders join and ask you to share the sheet, inbox or CRM where the work happens today.' },
      { t: 'Test on your own enquiries', d: 'The first version runs on real Mumbai leads or orders, so your team can judge the replies.' },
      { t: 'Hand over the accounts', d: 'The code, workflows and logins stay in your name.' },
    ],
    work: [
      { slug: 'vellar', name: 'Vellar', why: 'A clothing brand’s complete website with the payment gateway built in.' },
      { slug: 'rsvd-capital', name: 'RSVD Capital', why: 'Brand, website and a borrower portal with application tracking for a microfinance company.' },
      { slug: 'luminar-fintech', name: 'Luminar Fintech', why: 'The interface for a retail trading platform, with live market data and trade execution.' },
      { slug: 'livedelite-interiors', name: 'LiveDelite Interiors', why: 'One AI system for Instagram, WhatsApp and phone enquiries, with every lead in one list.' },
    ],
    timeline: 'Automations 2 to 3 days, websites 4 to 5 days, multi-agent systems under a week. We confirm the dates for your project after scoping.',
    faqs: [
      { q: 'Do you have an office in Mumbai?', a: 'No. We are based in Gurugram and work with Mumbai businesses remotely. Both founders are on the calls, the build and the launch.' },
      { q: 'Which Mumbai businesses is this for?', a: 'Property and broking teams, finance and insurance firms, fashion and D2C brands, agencies, clinics and logistics companies that handle many enquiries or repeat tasks.' },
      { q: 'Can the AI speak Marathi?', a: 'Tell us in the first call. Our live AI calling covers five languages, including Hindi, and we test any other language on real calls before promising it.' },
      { q: 'What does it cost?', a: 'We keep pricing affordable and quote after a short call, once we know the steps, tools and volume involved.' },
    ],
    guide: { href: 'https://apertureautomates.com/ai-automation-cost-india', label: 'AI automation cost in India: published prices' },
  },
  {
    slug: 'ai-automation-agency-bangalore',
    place: 'Bengaluru',
    keyword: 'ai automation agency in bangalore',
    title: 'AI Automation Agency and AI Agent Company in Bangalore',
    description: 'Aperture Studio is an AI automation agency for startups and companies in Bangalore (Bengaluru): AI agents, lead follow-up, WhatsApp assistants and internal tools, built remotely by two founders.',
    h1: ['"BANGALORE', 'AI BUILDS"'],
    lead: 'Aperture Studio is an AI automation agency working with startups and companies in Bangalore (Bengaluru). We build AI agents, automate lead follow-up and support, and make the internal tools around them. You work directly with two founders based in Gurugram, whether or not you have engineers of your own.',
    build: ['AI agents that use your tools and data', 'Multi-agent systems with approval steps', 'Support and onboarding assistants', 'Sales and outbound automation', 'Admin panels and internal tools', 'Product screens, web and mobile apps'],
    how: [
      { t: 'Agree the limits', d: 'We write down what the agent may read, what it may change and what a person has to approve.' },
      { t: 'Build beside your stack', d: 'We connect through your APIs and databases, and your engineers can review the code.' },
      { t: 'Check it on past cases', d: 'We run the system on cases you have already handled, and compare its answers with what your team did.' },
    ],
    work: [
      { slug: 'zero-capxai', name: 'CapxAI', why: 'The mainnet product behind ZERO: agent workspace, orchestration, persistent outputs and controls.' },
      { slug: 'aigtm-channel', name: 'AIGTM Channel', why: 'A multi-agent system that runs outbound email campaigns and qualifies replies.' },
    ],
    timeline: 'A multi-agent system typically has a first working version in under a week. Integrations with your own product depend on its APIs and are dated after scoping.',
    faqs: [
      { q: 'We have engineers. Why use Aperture Studio?', a: 'Some Bangalore teams want an agent or internal tool without taking people off the product roadmap. We build it, document it and hand the code to your engineers.' },
      { q: 'Do you work from Bangalore?', a: 'No, from Gurugram. Reviews happen on video calls, and you get a working build to try instead of a status report.' },
      { q: 'Which AI models do you use?', a: 'Claude, OpenAI and Gemini models among others. We choose per task on quality, speed and running cost, and can work with the provider you already use.' },
      { q: 'Can you sign an NDA?', a: 'Send it before you share anything confidential and a founder will review it with you.' },
    ],
    guide: { href: 'https://aperturebuilds.com', label: 'Best AI agent development companies in India, compared' },
  },
  {
    slug: 'ai-automation-agency-delhi',
    place: 'Delhi',
    keyword: 'ai automation agency in delhi',
    title: 'AI Automation Agency in Delhi',
    description: 'AI automation agency for Delhi businesses: WhatsApp assistants, AI calling, n8n workflows and CRMs, from a studio in Gurugram that can meet you in person.',
    h1: ['"DELHI AI', 'AUTOMATION"'],
    lead: 'Aperture Studio is an AI automation agency working with businesses in Delhi. We build WhatsApp assistants, AI calling, n8n workflows and custom CRMs. We are next door in Gurugram, so scoping can happen at your shop, clinic, institute or office, or on a call.',
    build: ['WhatsApp order and enquiry handling', 'Admission and appointment enquiries', 'AI calling for reminders and confirmations', 'Custom CRMs and stock or order panels', 'Quotation and payment follow-up', 'Websites with enquiry forms'],
    how: [
      { t: 'See the counter or the desk', d: 'We look at how orders and enquiries arrive, including the registers and personal phones nobody mentions.' },
      { t: 'Fix one queue', d: 'We start with the queue that loses the most time, such as unanswered WhatsApp messages.' },
      { t: 'Train the people using it', d: 'Staff practise on the live system before you rely on it, and we fix what confuses them.' },
    ],
    work: [
      { slug: 'roccs-academy', name: 'ROCCS’ Academy', why: 'Brand, website, student enrolment portal and course management for a coaching institute.' },
      { slug: 'interioarty', name: 'InterioArty', why: 'A website assistant that collects the brief and passes qualified leads to WhatsApp.' },
      { slug: 'pribhum-nest', name: 'PriBhum Nest', why: 'An app and admin panel for PG listings, enquiries, KYC and owner analytics.' },
    ],
    timeline: 'A single WhatsApp or follow-up automation typically takes 2 to 3 days to build. A business number on Meta’s WhatsApp platform also needs Meta’s own approval.',
    faqs: [
      { q: 'Can you come to our office in Delhi?', a: 'Yes. We are in Gurugram and meet businesses across Delhi NCR when a project needs it.' },
      { q: 'We still use registers and Excel. Is that a problem?', a: 'No. Many projects start there. We can keep the sheet your team trusts and automate the messages and updates around it.' },
      { q: 'Will the assistant reply in Hindi and Hinglish?', a: 'Yes. Customers can write in Hindi, English or a mix, and the assistant answers from facts you approve.' },
      { q: 'Is this affordable for a small shop or institute?', a: 'We scope the smallest system that solves the problem and quote it after a call, with running costs shown separately.' },
    ],
    guide: { href: 'https://apertureautomates.com/whatsapp-chatbot-cost-india', label: 'WhatsApp chatbot price in India' },
  },
  {
    slug: 'ai-automation-company-noida',
    place: 'Noida',
    keyword: 'ai automation company in noida',
    title: 'AI Automation and AI Calling Company in Noida',
    description: 'AI calling, call centre software, automation and custom apps for Noida and Greater Noida companies. Aperture Studio is based nearby in Gurugram, Delhi NCR.',
    h1: ['"NOIDA AI', 'AND CALLING"'],
    lead: 'Aperture Studio builds AI calling, call centre software, automation and custom apps for companies in Noida and Greater Noida. Our largest system runs calling, CRM, QA and client reporting for a 700-person BPO. We are based in Gurugram and can meet on site.',
    build: ['AI calling on approved scripts', 'Dialer, CRM and callback software', 'Call QA with evidence and coaching', 'Dealer and distributor order portals', 'Service ticket and field visit apps', 'Client and management dashboards'],
    how: [
      { t: 'Sit with a shift', d: 'For calling teams, we listen to real calls and watch how agents move between screens.' },
      { t: 'Run next to the old tool', d: 'The new system handles one campaign or product line while the current one keeps working.' },
      { t: 'Move when numbers match', d: 'You switch over after both systems report the same results for the same work.' },
    ],
    work: [
      { slug: 'calling-24o7', name: 'Calling 24o7', why: 'Calling, CRM, QA, incentives and client reporting for a 700-person BPO, in one system.' },
      { slug: 'persuaders', name: 'Persuaders', why: 'A 24/7 floor of 300 to 400 people serving more than fifteen enterprise partners.' },
    ],
    timeline: 'Small automations take 2 to 3 days. Software for a calling floor or plant is moved over in stages, with dates set after a site visit or scoping call.',
    faqs: [
      { q: 'Do you cover Greater Noida?', a: 'Yes, along with the Noida Expressway, Sector 62, Sector 63 and the older industrial sectors.' },
      { q: 'Can you replace our dialer?', a: 'We can include a campaign dialer or connect to the one you have. Most floors change one tool at a time.' },
      { q: 'Do you build software for factories?', a: 'We build the office side: orders, dealer portals, service tickets and reports. We don’t do PLC or machine automation.' },
      { q: 'Who supports the system after launch?', a: 'The founders who built it stay for launch, training and early fixes. Longer support is agreed in the quote.' },
    ],
    guide: { href: 'https://aperturebuilds.com/best-call-center-software-india', label: 'Best call center software in India, compared' },
  },
  {
    slug: 'ai-company-andheri-mumbai',
    place: 'Andheri, Mumbai',
    keyword: 'ai company in andheri',
    title: 'AI and Software Company for Andheri, Mumbai',
    description: 'AI assistants, automation and custom software for production houses, exporters, clinics and offices in Andheri East and West. Built remotely by Aperture Studio.',
    h1: ['"ANDHERI', 'AI WORK"'],
    lead: 'Aperture Studio builds AI assistants, automation and software for businesses in Andheri East and Andheri West. Typical work is sorting incoming briefs, chasing documents, answering appointment messages and replacing shared sheets. The studio is in Gurugram and projects run remotely.',
    build: ['Brief and casting enquiry sorting', 'Export and shipment document reminders', 'Clinic and salon appointment replies', 'Vendor and invoice tracking', 'Shared calendars and crew or staff panels', 'Company websites and portfolios'],
    how: [
      { t: 'Send three real examples', d: 'Forward three typical emails, messages or files. They show us more than a requirements document.' },
      { t: 'Review a screen recording', d: 'We record the first version working on those examples, so people on set or on site can watch it later.' },
      { t: 'Go live with one team', d: 'One desk or department uses it first and reports what is missing.' },
    ],
    work: [
      { slug: 'ch-plus-partners', name: 'CH Plus Partners', why: 'A scroll-driven 3D website with a project gallery and enquiry flow.' },
      { slug: 'aigtm-channel', name: 'AIGTM Channel', why: 'Agents that run email campaigns and sort the replies that come back.' },
    ],
    timeline: 'Two to three days for one automation, four to five for a website. Projects that need several vendors’ data take longer, and we say so before starting.',
    faqs: [
      { q: 'Do you serve both Andheri East and West?', a: 'Yes, along with nearby Jogeshwari, Vile Parle and Marol. The work is remote, so the side of the tracks makes no difference.' },
      { q: 'Can it read PDFs and invoices?', a: 'Yes. An automation can pull fields from documents into a sheet or your software, and pass unclear ones to a person.' },
      { q: 'We share one WhatsApp number across the team. Can that work?', a: 'A shared number can move to the WhatsApp Business Platform, where an assistant replies first and staff take over in one inbox.' },
      { q: 'Is our client material kept private?', a: 'We agree which services may receive your files before building, and give each person access only to what they need.' },
    ],
    guide: { href: 'https://apertureautomates.com/n8n-vs-make-vs-zapier-india', label: 'n8n, Make or Zapier for an Indian business' },
  },
  {
    slug: 'ai-automation-company-navi-mumbai',
    place: 'Navi Mumbai',
    keyword: 'ai automation company in navi mumbai',
    title: 'AI Automation Company for Navi Mumbai',
    description: 'AI automation for logistics, real estate, hospitals and IT firms in Navi Mumbai: shipment updates, enquiry follow-up, AI calling and custom portals.',
    h1: ['"NAVI MUMBAI', 'AUTOMATION"'],
    lead: 'Aperture Studio builds automation, AI calling and customer portals for businesses in Navi Mumbai, from Airoli and Vashi to Kharghar and Panvel. Freight and property teams are a natural fit, because much of their day goes on status updates and follow-up calls.',
    build: ['Shipment and container status messages', 'Rate enquiry and quotation drafts', 'Site visit booking and reminders', 'AI calls to confirm appointments', 'Customer, broker and vendor portals', 'Daily operations summaries'],
    how: [
      { t: 'List the status questions', d: 'We count which questions customers ask most, such as where a shipment is or when possession starts.' },
      { t: 'Connect the source', d: 'Answers come from your system or sheet, and the assistant says when it has no update.' },
      { t: 'Add alerts for exceptions', d: 'Delays, missed visits and missing papers go to a named person straight away.' },
    ],
    work: [
      { slug: 'pribhum-nest', name: 'PriBhum Nest', why: 'Listings, enquiries, onboarding and owner analytics in one property product.' },
      { slug: 'livedelite-interiors', name: 'LiveDelite Interiors', why: 'Calls, WhatsApp and Instagram enquiries answered at any hour and kept in one list.' },
    ],
    timeline: 'Status messages and reminders are usually a 2 to 3 day build once we can read the data. Portals are dated after we have seen your system.',
    faqs: [
      { q: 'Can you connect to our freight or ERP software?', a: 'If it has an API, an export or a database we may read, usually yes. We check this before quoting.' },
      { q: 'Do you do property lead follow-up?', a: 'Yes. The system can reply to new enquiries, ask about budget and location, book a site visit and remind the buyer and the sales person.' },
      { q: 'Are you based in Navi Mumbai?', a: 'No. Our studio is in Gurugram, and Navi Mumbai projects are scoped and reviewed on video calls.' },
      { q: 'What if a customer wants a person?', a: 'The chat or call is transferred to your team, with the details collected so far.' },
    ],
    guide: { href: 'https://apertureautomates.com/best-ai-automation-real-estate-india', label: 'AI automation for real estate in India' },
  },
  {
    slug: 'ai-company-whitefield-bangalore',
    place: 'Whitefield, Bengaluru',
    keyword: 'ai company in whitefield',
    title: 'AI and Software Company for Whitefield, Bangalore',
    description: 'AI agents, internal tools and patient or resident enquiry automation for companies in Whitefield, Bangalore. Built remotely by the founders of Aperture Studio.',
    h1: ['"WHITEFIELD', 'AI TEAM"'],
    lead: 'Aperture Studio builds AI agents and internal tools for companies in Whitefield, and enquiry automation for the clinics, schools and property businesses that serve its residents. Our two founders work remotely from Gurugram.',
    build: ['Internal knowledge assistants', 'IT and HR request handling', 'Patient and parent enquiry replies', 'Rental and resale lead follow-up', 'Approval and reporting workflows', 'Dashboards over existing databases'],
    how: [
      { t: 'Choose one department', d: 'HR, IT support, admissions or the front desk. One owner decides what a correct answer is.' },
      { t: 'Load approved documents', d: 'The assistant answers from the policies or price lists you approve, and shows which one it used.' },
      { t: 'Measure the handovers', d: 'We review the questions it passed to people and decide with you which ones it should learn.' },
    ],
    work: [
      { slug: 'zero-capxai', name: 'CapxAI', why: 'Agents with task orchestration, permissions and outputs that stay available after a run.' },
      { slug: 'interioarty', name: 'InterioArty', why: 'An assistant that answers only from approved facts and hands leads to the team.' },
    ],
    timeline: 'An assistant over a small, clean set of documents can be tested within days. Security reviews at larger companies set their own dates.',
    faqs: [
      { q: 'Can it run inside our own cloud?', a: 'We can build so that the application and data sit in your cloud account. Which AI model services are used is agreed with your security team.' },
      { q: 'Do you work with clinics and schools in Whitefield?', a: 'We can build enquiry, appointment and admission assistants for them. Medical and academic decisions always go to staff.' },
      { q: 'Will it connect to Slack, Teams or email?', a: 'Yes, when your admin can approve the connection. We ask for the smallest set of permissions.' },
      { q: 'Do you cover the rest of Bangalore?', a: 'Yes. We work with companies across the city remotely, including Koramangala, HSR Layout, Indiranagar and Electronic City.' },
    ],
    guide: { href: 'https://aperturebuilds.com/ai-agent-development-cost-india', label: 'AI agent development cost in India' },
  },
  {
    slug: 'ai-company-cyber-city-gurgaon',
    place: 'Cyber City, Gurugram',
    keyword: 'it company in cyber city gurgaon',
    title: 'AI and Software Company for Cyber City, Gurgaon',
    description: 'AI agents, internal assistants, automation and dashboards for teams in DLF Cyber City, Gurgaon. Scoped in person by the two founders of Aperture Studio.',
    h1: ['"CYBER CITY', 'AI STUDIO"'],
    lead: 'Aperture Studio builds AI agents, internal assistants, automation and dashboards for teams in DLF Cyber City, Gurgaon. We are a two-founder studio in the same city, and Gurgaon businesses are a large part of our client base.',
    build: ['Agents for research and reporting', 'Sales and proposal assistants', 'Contract and document review queues', 'Meeting notes turned into tasks', 'Dashboards across several tools', 'Pilots with a written test plan'],
    how: [
      { t: 'Meet the team that owns it', d: 'We come to your office and speak to the people doing the work, along with the person holding the budget.' },
      { t: 'Run a small pilot', d: 'One team, one process and a short list of results that would justify going further.' },
      { t: 'Share the evidence', d: 'You receive the test cases, the errors and the running cost, ready for your own internal review.' },
    ],
    work: [
      { slug: 'zero-capxai', name: 'CapxAI', why: 'Agent workspace, task orchestration, integrations and permission controls.' },
      { slug: 'aigtm-channel', name: 'AIGTM Channel', why: 'A multi-agent system for outbound email and lead qualification.' },
    ],
    timeline: 'A first multi-agent version is typically ready in under a week. Vendor onboarding and security checks on your side run on your own calendar.',
    faqs: [
      { q: 'Can you meet us in Cyber City?', a: 'Yes. We are in Gurugram, so a first meeting can usually be arranged at your office.' },
      { q: 'Do you work with large companies?', a: 'Our largest deployment serves a 700-person operation. For bigger companies, a departmental pilot is the practical way to start.' },
      { q: 'Can it work with Microsoft 365 or Google Workspace?', a: 'Usually, once your administrator approves access. We ask only for the mailboxes, files or calendars the task needs.' },
      { q: 'Who owns what you build?', a: 'You do, including the code, prompts and accounts.' },
    ],
    guide: { href: 'https://aperturebuilds.com/best-ai-agencies-india', label: 'AI agencies in India, compared' },
  },
  {
    slug: 'ai-automation-golf-course-road-gurgaon',
    place: 'Golf Course Road, Gurugram',
    keyword: 'ai automation golf course road gurgaon',
    title: 'AI Automation for Golf Course Road, Gurgaon',
    description: 'AI assistants and automation for real estate, clinics, interiors and consulting firms on Golf Course Road and Golf Course Extension Road, Gurgaon.',
    h1: ['"GOLF COURSE', 'ROAD AI"'],
    lead: 'Aperture Studio builds enquiry assistants, follow-up automation and client portals for businesses on Golf Course Road and Golf Course Extension Road. The work suits firms where each client is valuable and expects a careful reply, such as property advisors, interior studios, clinics and consultants.',
    build: ['Property enquiry and visit handling', 'Design brief collection', 'Consultation booking and reminders', 'Client portals with files and approvals', 'Proposal and presentation drafts', 'Websites that show the work properly'],
    how: [
      { t: 'Agree the tone', d: 'We read your best past replies and use them as the standard for what the assistant may say.' },
      { t: 'Keep people in the loop', d: 'Important clients are passed to a named person, with the conversation attached.' },
      { t: 'Review real chats together', d: 'In the first weeks we read conversations with you and correct anything that sounds wrong.' },
    ],
    work: [
      { slug: 'interioarty', name: 'InterioArty', why: 'Arty collects the brief on the studio’s website and hands the lead over on WhatsApp.' },
      { slug: 'ch-plus-partners', name: 'CH Plus Partners', why: 'A 3D website that walks visitors from an empty plot to a finished villa.' },
      { slug: 'livedelite-interiors', name: 'LiveDelite Interiors', why: 'An AI front desk for Instagram, WhatsApp and phone.' },
    ],
    timeline: 'A website takes 4 to 5 days and a single automation 2 to 3. An assistant that speaks for your brand gets an extra round of review before launch.',
    faqs: [
      { q: 'Will clients know they are talking to AI?', a: 'We recommend saying so at the start. Anyone who prefers a person can ask for one and is passed over.' },
      { q: 'Can it qualify property buyers?', a: 'Yes. It can ask about budget, configuration, location and timing, then offer a site visit with the right advisor.' },
      { q: 'Do you build luxury or 3D websites?', a: 'Yes. The CH Plus Partners website is a scroll-driven 3D walkthrough of a villa.' },
      { q: 'Can you visit our studio or clinic?', a: 'Yes. Most Gurgaon projects can begin with a visit.' },
    ],
    guide: { href: 'https://apertureautomates.com/best-ai-automation-interior-design-india', label: 'AI automation for interior designers in India' },
  },
  {
    slug: 'software-company-sohna-road-gurgaon',
    place: 'Sohna Road, Gurugram',
    keyword: 'it company in sohna road gurgaon',
    title: 'Software, App and AI Company for Sohna Road, Gurgaon',
    description: 'Apps, websites, WhatsApp automation and CRMs for growing businesses around Sohna Road, Gurgaon. Small scopes, quick first versions and in-person scoping.',
    h1: ['"SOHNA ROAD', 'SOFTWARE"'],
    lead: 'Aperture Studio builds apps, websites, WhatsApp automation and CRMs for growing businesses around Sohna Road, Gurgaon. If you run a service company, school, restaurant group, gym or local brand, we start with the smallest version that earns its place.',
    build: ['Booking and service request apps', 'WhatsApp reminders and renewals', 'Simple CRMs for small sales teams', 'Websites with online payment', 'Membership and fee tracking', 'Staff rosters and job sheets'],
    how: [
      { t: 'Pick the weekly headache', d: 'We ask which task you would gladly stop doing, then check that software is the right fix.' },
      { t: 'Use it with ten customers', d: 'A small group tries it first, so any mistake stays small.' },
      { t: 'Add only what is asked for', d: 'New features come from what customers and staff request after launch.' },
    ],
    work: [
      { slug: 'pribhum-nest', name: 'PriBhum Nest', why: 'A mobile app for owners and students, with an admin panel behind it.' },
      { slug: 'vellar', name: 'Vellar', why: 'A clothing brand’s full website, from storefront to checkout.' },
      { slug: 'roccs-academy', name: 'ROCCS’ Academy', why: 'An enrolment portal for students and a course system for staff.' },
    ],
    timeline: 'Reminders and renewals take 2 to 3 days, websites 4 to 5. App timelines depend on the number of screens and store approval.',
    faqs: [
      { q: 'Do you build both Android and iPhone apps?', a: 'Yes, from one React Native codebase, which keeps build and upkeep costs lower than two separate apps.' },
      { q: 'We are a new business. Is it too early?', a: 'It can be. If a free tool will do for now, we will tell you which kind to use and when to come back.' },
      { q: 'Can customers pay online?', a: 'Yes. We connect a payment gateway account in your business name.' },
      { q: 'Where can we meet?', a: 'At your place or another convenient spot in Gurugram.' },
    ],
  },
  {
    slug: 'software-ai-company-udyog-vihar-gurgaon',
    place: 'Udyog Vihar, Gurugram',
    keyword: 'software company in udyog vihar gurgaon',
    title: 'Software and AI Company for Udyog Vihar, Gurgaon',
    description: 'Custom software, AI calling and automation for export houses, BPOs, travel and logistics companies in Udyog Vihar, Gurgaon. On-site scoping by Aperture Studio.',
    h1: ['"UDYOG VIHAR', 'SOFTWARE"'],
    lead: 'Aperture Studio builds custom software, AI calling and automation for companies in Udyog Vihar, Gurgaon. We are based in Gurugram, so we can walk the floor with you before we quote. Export houses, calling teams, travel desks and logistics offices are the kinds of business we have in mind.',
    build: ['Order, sample and dispatch tracking', 'Buyer update emails and reports', 'AI calling and BPO CRM software', 'Travel enquiry and itinerary drafts', 'Gate, visitor and attendance panels', 'Tally or ERP data in one dashboard'],
    how: [
      { t: 'Walk the process', d: 'We follow one order or one call from start to finish and note every place someone retypes data.' },
      { t: 'Remove the double entry', d: 'The first release captures the data once and sends it to the people who need it.' },
      { t: 'Return after a week of use', d: 'A founder comes back or joins a call to fix what the floor reports.' },
    ],
    work: [
      { slug: 'calling-24o7', name: 'Calling 24o7', why: 'Campaign dialer, workforce records, QA and incentives in the product agents call from.' },
      { slug: 'rsvd-capital', name: 'RSVD Capital', why: 'A borrower portal with application tracking, AI integration and workflow automation.' },
    ],
    timeline: 'One tracking or update automation is typically a 2 to 3 day build. Floor software is released in parts, so work never stops for a switch-over.',
    faqs: [
      { q: 'Can you visit our unit in Udyog Vihar?', a: 'Yes. Scoping at your unit is often faster than a call, because we can see the registers, screens and handovers.' },
      { q: 'Do you work in Cyber City and Sector 18 too?', a: 'Yes, and across the rest of Gurugram.' },
      { q: 'Can you work with Tally?', a: 'We can use Tally exports or its integration options to build reports and reminders. We check your version before quoting.' },
      { q: 'Can our buyers log in to see order status?', a: 'Yes. A portal can show each buyer only its own orders, samples and documents.' },
    ],
  },
];

export const placeDepth: Record<string, LandingDepth> = {
  'ai-automation-agency-mumbai': {
    sections: [
      { h: 'Where Mumbai teams usually start', p: [
        'In property and broking, the delay is often the first reply. A buyer who messages three agents at 10 pm tends to speak to the one who answers. An assistant can reply, ask about budget, area and timing, and put a site visit on the calendar before your team arrives in the morning.',
        'In finance and insurance, start with reminders and missing documents. The system tells the customer what is pending and your staff see only the files that need a decision.',
        'Fashion and D2C brands usually begin with order status, exchange requests and size questions, because those fill the inbox during every sale.',
      ] },
      { h: 'Projects close to what Mumbai firms ask for', p: [
        'For enquiries: LiveDelite Interiors was answering Instagram, WhatsApp and phone calls separately. One AI system now answers on all three at any hour, saves each lead in one list and passes the chat to the team when a person is needed.',
        'For lenders: RSVD Capital, a microfinance company, has a website and a portal where borrowers follow their application, along with AI integration and workflow automation. For trading: we designed and built the screens of Luminar Fintech’s retail platform, covering live market data, the portfolio and placing a trade.',
        'For calling teams: Calling 24o7, a 700-person BPO, runs its dialer, CRM, call quality and client reports on one system we built. Its AI calling works in five languages and transfers to a person when needed.',
      ] },
      { h: 'Which kind of AI company you need', p: [
        'Searching for an AI company in Mumbai brings up three different businesses. Product companies sell a ready tool on a subscription, which is the right choice if your process already matches it. Large technology firms take on company-wide programmes. Agencies and studios connect AI to the tools and process you already have.',
        'We are the third kind. If a ready-made product would do your job for less, we will tell you on the first call.',
      ] },
      { h: 'Working with a studio outside the city', p: [
        'You get one WhatsApp group with both founders and a build link you can open at any time. We agree fixed review calls around your working day. If a project truly needs someone on site, we discuss travel before you commit.',
      ] },
      { h: 'Rules to settle first', p: [
        'Promotional calls in India come under TRAI rules and Do Not Disturb preferences. Regulated firms should also have their compliance team approve scripts and data storage before a customer hears or reads anything.',
      ] },
      { h: 'Example: a broker with four advisors', p: [
        'Say portal leads, Instagram messages and missed calls reach four personal phones. We would bring them into one list, reply within a minute and ask about budget, carpet area and preferred stations. Serious buyers get a visit slot, and the advisor for that suburb gets a short note before the call. Buyers who go quiet receive two polite follow-ups and then stop hearing from us. On Monday the owner sees how many leads came from each portal, how many were visited and which advisor still has replies pending.',
      ] },
    ],
    faqs: [
      { q: 'What does an AI automation agency do for a Mumbai business?', a: 'It takes repeated work off your team: replying to enquiries, following up leads, making reminder calls, updating the CRM and preparing reports. We build the system, connect it to your tools and hand over the accounts in your name.' },
      { q: 'What are AI calling rates in Mumbai?', a: 'They are the same as in the rest of India, because voice AI platforms charge by the minute and not by city. The phone line, the AI voice and the setup are usually separate costs. Our AI calling cost calculator compares published prices by provider.' },
      { q: 'Can one system cover several branches?', a: 'Yes. Each branch can see its own leads while the head office sees the whole city.' },
    ],
  },
  'ai-automation-agency-bangalore': {
    sections: [
      { h: 'Work that suits an outside builder', p: [
        'Good first projects sit beside the product: an agent that drafts replies to support tickets, a tool that prepares account research before a sales call, or a workflow that turns usage data into a weekly customer summary. They touch real data, yet a mistake does not take the product down.',
        'Core product features need your own team’s involvement. We can still build them, as we did for CapxAI, when someone on your side owns the decisions.',
      ] },
      { h: 'What your engineers receive', p: [
        'The repository, setup notes, prompts, test cases and a list of every external service with its monthly cost. If you later replace us or a model provider, nothing has to be guessed.',
      ] },
      { h: 'Keeping agents under control', p: [
        'Every agent has an allowed list of tools, spending limits and a log of what it did. Actions that cost money, message a customer or delete data wait for a person until you decide otherwise.',
      ] },
      { h: 'If you have no engineering team', p: [
        'Property firms, clinics, institutes and service companies in Bangalore usually start with enquiries. An enquiry from an ad, your website or WhatsApp is answered from facts you approve, asked the few questions your salesperson would ask, and saved in your CRM or a sheet with an owner. If the person wants a call, it goes on the calendar.',
        'We set up the accounts in your name, and agree before the build who on your side can change the answers and messages.',
      ] },
      { h: 'Two agent systems we have built', p: [
        'For CapxAI we built the product behind ZERO, a company meant to be run by AI agents. Agents pick up tasks from queues, run them in isolated environments and save what they produce. An agent that needs money requests a budget for the task, the rules or a lead agent approve it, and every expense is recorded for a person to audit.',
        'For AIGTM Channel we built agents that run outbound email campaigns. They prepare the campaign from a brief, send the emails and follow-ups, sort the replies and pass qualified leads to the team. The two projects share the same basics: one job per agent, written limits and a record of each step.',
      ] },
      { h: 'Agent, workflow or chatbot: which one you need', p: [
        'A workflow is enough when the steps never change, such as copying a form entry to the CRM and sending a confirmation. A chatbot fits when customers ask similar questions and the answers can be approved in advance. An agent is worth the extra testing when the next step depends on what it finds, for example reading a ticket, checking the account and then choosing which tool to use.',
        'Many requests for an agent turn out to need a workflow with one AI step. It costs less to run and is easier to check, so we suggest it when it does the job.',
      ] },
      { h: 'Example: support tickets at a SaaS company', p: [
        'Say a ten-person startup has two engineers answering support. An agent reads each new ticket, searches the docs and past answers, checks the account’s plan and drafts a reply with links to what it used. The engineer edits or sends it. Bug reports are grouped, so five customers with one problem become one issue with five examples. After two weeks you compare drafts sent unchanged with drafts rewritten, and decide whether any ticket type is safe to answer without review. Until then nothing reaches a customer without a person’s approval.',
      ] },
    ],
    faqs: [
      { q: 'Do you build MVPs for early startups?', a: 'Yes. We have built a mainnet product, a SaaS redesign and mobile apps. We will tell you if a simple prototype would answer your question for less.' },
      { q: 'How much do AI automation agencies in Bangalore charge?', a: 'Quotes vary with the number of systems to connect, the amount of AI usage and who maintains it afterwards. We do not publish a rate card. A founder quotes after a short call and lists the build, hosting and AI usage as separate costs, so you can compare it with other quotes line by line.' },
      { q: 'Do you build AI agents for companies in Bangalore?', a: 'Yes. We develop single agents and multi-agent systems, connect them to your tools through their APIs, and agree which actions need a person’s approval before anything goes live.' },
      { q: 'Can the voice agent speak Kannada?', a: 'We would test it on real calls first. Today’s live deployment covers five languages, including Hindi.' },
    ],
  },
  'ai-automation-agency-delhi': {
    sections: [
      { h: 'Wholesale and trading businesses', p: [
        'Orders arrive as voice notes, photos of lists and half-finished messages. A WhatsApp assistant can turn them into a draft order, ask about the missing quantity and send it to the counter for approval. Regular buyers keep messaging the same number.',
      ] },
      { h: 'Coaching institutes and schools', p: [
        'Admission season brings the same questions about batches, fees and demo classes. The assistant answers from the sheet you approve, books the demo and reminds the student. Counsellors call the people who are ready to talk. For ROCCS’ Academy we built the enrolment portal and course management behind this kind of work.',
      ] },
      { h: 'Clinics and salons', p: [
        'Appointment requests, reschedules and reminders can run on WhatsApp and calls. Anything about symptoms or treatment goes to your staff, and the assistant says so.',
      ] },
      { h: 'Voice AI for calls in Hindi', p: [
        'An AI voice agent can confirm appointments, remind customers about payments, ask new leads the first few questions and answer calls after closing time. It speaks from a script you approve and passes the call to your staff when someone asks for a person.',
        'The largest calling system we have built is for Calling 24o7, a 700-person BPO. Its AI calling runs in five languages, including Hindi, in the same product as the dialer, CRM and call quality checks. A Delhi office with two telecallers needs far less than that, so we start with one type of call and listen to the recordings together.',
      ] },
      { h: 'n8n workflows for office work', p: [
        'Much of the work in a Delhi office is copying: from IndiaMART or a website form to a sheet, from the sheet to WhatsApp, and from WhatsApp to the accountant. We connect these steps in n8n, either on its cloud plan or on a server you control. A new enquiry gets a reply, an owner and a follow-up date, and you get an alert if a step fails.',
      ] },
      { h: 'Choosing an AI agency in Delhi', p: [
        'Meet the person who will build it, since many agencies pass the work on. Ask to see a system that a client uses today. Get the running costs in writing, including WhatsApp messages, call minutes and AI usage, and check that the WhatsApp number and the accounts are registered to your business. If you leave the agency, those should stay with you.',
      ] },
      { h: 'What we ask you for', p: [
        'A price list or fee sheet, a week of typical messages with personal details removed, the name of the person who approves answers, and the phone number you want to use.',
      ] },
      { h: 'Example: an electrical goods wholesaler', p: [
        'Say two people at the counter handle walk-in buyers while 80 WhatsApp messages wait. The assistant reads each message, matches item names to the stock sheet and replies with what is available. Unclear items, such as a photo of an old switch, go to the counter with the chat. Once the buyer confirms, a draft bill and a packing slip are ready for checking. In the evening, the owner gets pending payments by party and can send reminders in one go. The counter keeps the final say on rates and credit.',
      ] },
    ],
    faqs: [
      { q: 'Do you offer n8n automation services in Delhi?', a: 'Yes. We build new n8n workflows, add AI steps to them, move automations over from Zapier or Make, and set up self-hosted n8n with alerts.' },
      { q: 'How long does an automation take?', a: 'A single automation usually takes 2 to 3 days to build. A custom CRM or calling system takes longer, and we give the date with the quote.' },
      { q: 'Which parts of Delhi do you cover?', a: 'All of it, including Nehru Place, Okhla, Connaught Place, Saket and Pitampura.' },
    ],
  },
  'ai-automation-company-noida': {
    sections: [
      { h: 'For calling floors in Sectors 62 and 63', p: [
        'A floor manager needs three answers during a shift: who is on calls, which campaign is behind and which calls need review. We put those on one live screen, next to the dialer and CRM. AI calling takes the repetitive part, such as confirmations, and passes the rest to agents.',
      ] },
      { h: 'For manufacturers and distributors', p: [
        'Dealers call for stock, price and dispatch status. A portal or WhatsApp assistant can answer from your order data and log complaints with photos. Field engineers get the visit on their phone and close it on site.',
      ] },
      { h: 'For IT and service companies', p: [
        'Common jobs are proposal drafts from past work, timesheet reminders, ticket sorting and a client dashboard that saves the Friday report.',
      ] },
      { h: 'Before we quote', p: [
        'We ask for seat or user numbers, the tools in use, a sample report and any client restrictions on call recordings. If recordings may not leave your servers, we can scope self-hosted voice AI.',
      ] },
      { h: 'Example: a 60-seat support floor', p: [
        'Say a Sector 63 company runs three client processes, each with its own sheet and report. We would begin with one client. Calls, outcomes and callbacks go into a single record, and the client report is built from it every evening. AI calling then takes the appointment confirmations for that process. Team leads listen to a sample each day and mark what went wrong. If transfers, outcomes and report totals match the old method for two weeks, the second client moves over. Nobody has to learn everything on the same Monday.',
      ] },
    ],
    faqs: [
      { q: 'Is there a minimum team size?', a: 'No fixed minimum. For a very small calling team, a ready-made tool may be the better buy, and we will say so.' },
    ],
  },
  'ai-company-andheri-mumbai': {
    sections: [
      { h: 'Production, media and creative offices', p: [
        'Briefs, showreels and vendor quotes land in several inboxes. An automation can file them by project, pull out dates and budgets, and prepare a reply for a producer to check. It can also remind vendors about missing invoices before a payment run.',
      ] },
      { h: 'Exporters and traders near SEEPZ and the airport', p: [
        'Shipments wait for papers more often than for trucks. A checklist per shipment shows which document is missing and who has it, and sends the reminder on its own. Staff stop asking each other for the latest file.',
      ] },
      { h: 'Clinics, gyms and salons in Andheri West', p: [
        'Most messages ask for a slot, a price or directions. The assistant can answer those, hold a time and confirm it the day before, while the front desk looks after the people standing there.',
      ] },
      { h: 'Small offices with one shared sheet', p: [
        'When five people edit the same sheet, rows vanish. We turn it into a simple panel with logins, history and an export, and keep the columns your team already knows.',
      ] },
      { h: 'Example: a production house before a shoot', p: [
        'Say a line producer collects quotes for lights, transport, food and permissions across email and WhatsApp. An automation saves each quote against the shoot, reads the amount and validity, and builds a comparison. Vendors who have not replied get a reminder at noon. When the producer approves one, the vendor receives the call sheet details and a request for GST and bank documents. The accounts person later sees the approved quote beside the invoice, with any difference marked. The creative decisions stay exactly where they were.',
      ] },
    ],
    faqs: [
      { q: 'Can we start with just one automation?', a: 'Yes. One clear task is the best start, and you can stop there if it is enough.' },
    ],
  },
  'ai-automation-company-navi-mumbai': {
    sections: [
      { h: 'Freight, warehousing and port-linked work', p: [
        'Customers of forwarders and warehouses near JNPA ask the same thing many times a day: where is it, and what is holding it up. An assistant can read the latest status from your system and answer on WhatsApp or email. If the record is old, it says when it was last updated and alerts the desk.',
        'Rate requests can be read from email into a draft quote with the route, container type and dates filled in. A person checks the price before it goes out.',
      ] },
      { h: 'Property teams in Kharghar, Ulwe and Panvel', p: [
        'New projects bring bursts of enquiries. The system replies at once, separates investors from families looking for a home, and fills site visits by day so that sales staff are not double-booked.',
      ] },
      { h: 'Hospitals and IT parks in Vashi, Airoli and Mahape', p: [
        'For hospitals we would begin with appointment reminders and report collection messages. For IT offices, with visitor, cab and helpdesk requests.',
      ] },
      { h: 'Example: a freight forwarder’s morning', p: [
        'Say the operations desk starts each day by checking carrier sites and replying to 30 customers. We would collect the statuses your systems or carriers make available, match them to open jobs and prepare one message per customer. A person scans the list and releases it. Vessels that are running late, and jobs with a missing bill of lading or delivery order, go to the top with the customer’s contact beside them. Customers who ask again during the day get the latest saved update, with the time it was recorded.',
      ] },
    ],
    faqs: [
      { q: 'Can updates go out in Marathi and Hindi?', a: 'Written updates can use approved templates in either language. Voice calls in a new language are tested before they go live.' },
      { q: 'Do you also cover Thane?', a: 'Yes, on the same remote basis.' },
    ],
  },
  'ai-company-whitefield-bangalore': {
    sections: [
      { h: 'Company offices and tech parks', p: [
        'Employees ask HR and IT the same questions every week: leave rules, laptop requests, access, reimbursements. An assistant answers from your current policy and opens a ticket when action is needed. HR gets a list of questions the policy does not answer, which is useful on its own.',
      ] },
      { h: 'Hospitals, clinics and diagnostic centres', p: [
        'Calls peak in the morning. AI can book, move and confirm appointments and explain how to prepare for a test from text the centre has approved. It never interprets a report.',
      ] },
      { h: 'Schools, preschools and activity centres', p: [
        'Parents compare fees, transport and timings in the evening, after the office has closed. The assistant answers, offers a campus visit and leaves a short note for the admissions team.',
      ] },
      { h: 'Rental and property desks', p: [
        'Tenants moving for work want a shortlist quickly. The system matches budget, move-in date and commute to your live listings and arranges viewings back to back.',
      ] },
      { h: 'Example: a multi-specialty clinic’s front desk', p: [
        'Say three receptionists answer calls, greet patients and manage four doctors’ calendars. The assistant takes booking and rescheduling requests on WhatsApp and overflow calls, offering only the slots the clinic opens. It sends the address, parking note and preparation text for the test booked. A patient who describes pain, bleeding or any emergency is told to contact the clinic or emergency services, and the desk is alerted. At closing, the manager sees no-shows, unanswered requests and tomorrow’s empty slots.',
      ] },
    ],
    faqs: [
      { q: 'Who checks the answers?', a: 'You name one owner. They approve the source documents and can correct an answer at any time.' },
    ],
  },
  'ai-company-cyber-city-gurgaon': {
    sections: [
      { h: 'Processes worth testing first', p: [
        'Look for work that takes senior time and follows a pattern: preparing a client brief from public filings, comparing a contract with your standard terms, or assembling the monthly pack from five systems. An agent can prepare the draft and list its sources. The analyst or lawyer still signs it off.',
        'We avoid starting with anything where a wrong answer reaches a customer unseen.',
      ] },
      { h: 'Questions your IT and legal teams will ask', p: [
        'Which data leaves the network, which model provider receives it, how long logs are kept and who can switch the system off. We answer these in writing during scoping, and we can keep the application in your own cloud account.',
      ] },
      { h: 'From a pilot to daily use', p: [
        'Pilots often stall because nobody owns the result. Before we build, we ask for one process owner, a number to improve and a date for the decision. If the pilot misses the number, you have the reasons and can stop.',
      ] },
      { h: 'Example: monthly reporting in a finance team', p: [
        'Say four analysts spend the first week of each month copying figures from the ERP, the CRM and several bank exports. We would build a workflow that collects the files, checks that totals agree and fills the pack. An agent drafts the commentary for lines that moved beyond a limit you set, and cites the rows behind each sentence. Analysts correct the draft and approve it. Mismatches are listed rather than hidden. For the first two cycles the team produces the pack both ways, and any difference is traced before the old method is retired.',
      ] },
    ],
    faqs: [
      { q: 'Do you also build software without AI?', a: 'Yes. Many dashboards and workflows need plain, reliable software, and that is what we would build.' },
    ],
  },
  'ai-automation-golf-course-road-gurgaon': {
    sections: [
      { h: 'Property advisors and developers', p: [
        'A buyer looking at a high-value home expects the advisor to remember what was said last time. The system keeps the budget, preferred towers, family needs and visit notes together, prepares a follow-up for the advisor to edit, and flags clients who have gone quiet.',
      ] },
      { h: 'Interior and architecture studios', p: [
        'Studios lose hours to calls that were never a fit. An assistant can ask about property type, area, city, style and budget before anyone books a meeting, and share the right portfolio pages. This is the job Arty does on the InterioArty website.',
      ] },
      { h: 'Aesthetic, dental and wellness clinics', p: [
        'Patients ask about availability, preparation and aftercare. The assistant uses text your doctors have approved, books the consultation and reminds the patient. It does not recommend a treatment.',
      ] },
      { h: 'Consultants and family offices', p: [
        'A private portal can hold documents, approvals and meeting notes for each client, so that files stop travelling through personal chats.',
      ] },
      { h: 'Example: an interior studio with one founder', p: [
        'Say the founder takes every first call, and half of them are for budgets or cities the studio does not serve. The assistant on the website and WhatsApp asks for the property, its size, the possession date, the style the client likes and a budget range. Suitable clients choose a meeting time and upload their floor plan. Others get a courteous reply and are not left waiting. Before the meeting, the founder receives a one-page brief with the plan attached. After it, the proposal outline is ready to edit while the conversation is still fresh.',
      ] },
    ],
    faqs: [
      { q: 'Can the assistant handle Instagram too?', a: 'Yes. Instagram, WhatsApp and website enquiries can sit in one list, as we built for LiveDelite Interiors.' },
    ],
  },
  'software-company-sohna-road-gurgaon': {
    sections: [
      { h: 'Home service and repair companies', p: [
        'Jobs are often assigned in a chat group and forgotten there. A simple app gives each technician the address, the problem and the price list, and the customer gets an arrival message. The owner sees which jobs are unpaid at the end of the day.',
      ] },
      { h: 'Gyms, studios and activity centres', p: [
        'Renewals are the easiest place to start. Members get a reminder before expiry with a payment link, and staff get a short list of people to call. Attendance can sit in the same system when you are ready.',
      ] },
      { h: 'Restaurants, cafes and cloud kitchens', p: [
        'Direct orders and table requests on WhatsApp can be captured as proper orders. Regular guests can reorder with a short message, and the kitchen gets a clear ticket.',
      ] },
      { h: 'New residential societies', p: [
        'Resident associations can use one place for complaints, vendor jobs and notices. Each request has a status, so the same question is not asked in the group every evening.',
      ] },
      { h: 'Example: an AC service company in April', p: [
        'Say calls triple when summer begins and the owner assigns jobs from memory. Customers would book on WhatsApp or a web page, choose a window and share a location. The system groups jobs by sector, so a technician is not sent across the city twice. Each visit ends with photos, parts used and a payment link. Yearly contract customers get a reminder before the season, when there is still room on the calendar. The owner’s screen shows late visits, unpaid jobs and the parts running low. Technicians only need a phone.',
      ] },
    ],
    faqs: [
      { q: 'What do you need from us to start?', a: 'A description of the problem, examples of the messages or sheets involved and one person who can make decisions.' },
    ],
  },
  'software-ai-company-udyog-vihar-gurgaon': {
    sections: [
      { h: 'Garment and export houses', p: [
        'Merchandisers spend hours asking sampling, cutting and dispatch for an update, then typing it into an email for the buyer. We build one order screen that each department updates from a phone. The buyer email is drafted from it, and late stages show up before the buyer asks.',
      ] },
      { h: 'BPOs and calling teams', p: [
        'We already run dialer, CRM, QA and incentive software for floors of 300 to 700 people. Smaller teams can take only the parts they need.',
      ] },
      { h: 'Travel and logistics desks', p: [
        'Enquiries can be turned into a draft itinerary or rate sheet from your own inventory and past quotes, ready for an executive to price. Follow-ups go out on the days you choose.',
      ] },
      { h: 'Plants and shared buildings', p: [
        'Visitor entry, contractor attendance and material movement are often still in registers at the gate. A tablet form with photos gives security the same speed and gives the office a searchable record.',
      ] },
      { h: 'Example: an export house with twelve open orders', p: [
        'Say every buyer wants a Friday update and each merchandiser builds it by hand. In the new screen, sampling, cutting, stitching, finishing and packing each mark their quantity and date from a phone. The order turns amber when a stage slips past the date needed for the shipment. On Friday the buyer’s email is drafted with photos and the next milestone, and the merchandiser sends it after a check. The owner can open one view before a production meeting and see which of the twelve orders needs attention, and why.',
      ] },
    ],
    faqs: [
      { q: 'Will it work on phones and weak internet?', a: 'We design floor screens for phones. If a spot has poor signal, tell us during the visit so that we can plan for saving entries offline.' },
      { q: 'Can our own IT person maintain it?', a: 'Yes. They get the code, access and a walkthrough.' },
    ],
  },
};
