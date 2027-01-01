// Industry pages at /industries/<slug> (wave 2). Rules: only client facts from lib/data.ts, no invented results,
// clients, prices or regulatory claims. Each page must stand on its own: no paragraph shared with another page.
import type { Faq } from './tools';

export type Industry = {
  slug: string; wave: number; name: string; blurb: string;
  title: string; h1: string; description: string; keyword: string;
  answer: string;
  jobs: { t: string; d: string }[];        // the calls and messages AI takes over in this business
  flow: { h: string; steps: string[] };    // one worked example of a flow
  sections: { h: string; p: string[]; table?: { head: string[]; rows: string[][] } }[];
  proof?: { slug: string; name: string; why: string }[];
  faqs: Faq[];
  related: { label: string; href: string }[];
  sources?: { label: string; href: string }[];
};

export const INDUSTRIES: Industry[] = [
  {
    slug: 'real-estate', wave: 2, name: 'Real estate',
    blurb: 'First calls to new enquiries, buyer qualification and site visit booking.',
    title: 'AI Calling and Automation for Real Estate in India',
    h1: 'AI calling and automation for real estate',
    keyword: 'ai for real estate india',
    description: 'How Indian developers, brokers and channel partners use AI voice agents and WhatsApp automation to call new enquiries within minutes, qualify buyers, book site visits and follow up. Built by Aperture Studio.',
    answer: 'In real estate, AI is most useful on the first response. A voice agent or WhatsApp assistant contacts a new enquiry within minutes, asks about budget, location, configuration and timeline, and books a site visit, then hands the buyer to a salesperson with the answers already in the CRM.',
    jobs: [
      { t: 'First call to new enquiries', d: 'Leads from property portals, Meta lead forms and your website are called or messaged as they arrive, including in the evening and on weekends when the sales team is off.' },
      { t: 'Qualification', d: 'The agent asks the questions your team asks today: budget, preferred location, BHK or plot size, ready to move or under construction, home loan needed, and when they want to buy.' },
      { t: 'Site visit booking and reminders', d: 'Visits are booked into the salesperson’s calendar, confirmed on WhatsApp with the location pin, and reminded the day before and on the morning of the visit.' },
      { t: 'Follow-up on older leads', d: 'Enquiries that went quiet are called again with a new launch, price revision or possession update, and the ones that answer are passed back to sales.' },
      { t: 'Feedback after the visit', d: 'A short call or message after the visit records what the buyer thought, so the salesperson knows whether to send a revised offer.' },
      { t: 'Rental and PG enquiries', d: 'For rentals and paying-guest properties, the assistant answers availability, rent and amenities questions and collects the details the owner needs.' },
    ],
    flow: {
      h: 'Example: a Meta lead form enquiry for a 3 BHK project',
      steps: [
        'The lead form is submitted at 9:40 pm and the details reach the CRM.',
        'Within a few minutes the voice agent calls in Hindi or English, says it is the project’s assistant, and confirms the buyer’s interest.',
        'It asks budget, preferred tower or floor, loan requirement and timeline, and answers stock questions only from the price list and brochure the developer approved.',
        'If the buyer wants to visit, it offers the next free slots and books one. A WhatsApp confirmation follows with the address and the salesperson’s name.',
        'The CRM record now holds the answers and a call summary. The salesperson calls back the next morning with the context ready.',
      ],
    },
    sections: [
      { h: 'Why speed matters in property sales', p: [
        'Property buyers usually enquire on several projects at once, often late in the day. The first project to call back with useful answers tends to get the site visit. A voice agent removes the gap between the enquiry and the first conversation without adding a night shift.',
        'It also keeps the salesperson’s time for the conversations that need them: negotiation, the site visit and closing. Anything the agent cannot answer from approved material is passed to a person rather than guessed.',
      ] },
      { h: 'A small office that already uses a CRM', p: [
        'You can keep the CRM you have. With Zoho CRM, for example, a new enquiry triggers the call, and the answers, call summary and site visit are written back to the same record. A team of ten can start with one job, usually the first call to every new enquiry, and add WhatsApp follow-up later.',
        'AI calling starts from ₹2 a minute, depending on volume and languages. The setup is quoted separately after a short call.',
      ] },
      { h: 'Languages and tone', p: [
        'Buyers in most Indian cities switch between Hindi and English in the same sentence, and regional languages matter outside the metros. Aperture Studio builds voice agents that speak Hindi, English and regional languages, and has run AI calling in five languages in production BPO work.',
      ] },
      { h: 'What we need from you to start', p: [
        'Where your leads arrive today (portals, Meta forms, website, a CRM or a spreadsheet), the questions your team asks on a first call, the approved price list and project details, calling hours, and who should receive each kind of lead. Call only people who have enquired, within the hours you set.',
      ] },
    ],
    proof: [
      { slug: 'pribhum-nest', name: 'PriBhum Nest', why: 'A PG platform where owners and students manage listings, bed availability, enquiries, KYC and rewards in one app, with an admin panel for approvals.' },
      { slug: 'calling-24o7', name: 'Calling 24o7', why: 'AI calling in regional languages with transfer to a person, running inside the operating system we built for a 700-person BPO.' },
    ],
    faqs: [
      { q: 'Can an AI agent call leads from 99acres, MagicBricks or Housing.com?', a: 'Yes, once the leads reach a system it can read. If portal leads already arrive in your CRM, an email inbox or a sheet, the agent picks them up from there and calls within minutes.' },
      { q: 'Will buyers know they are speaking to an AI?', a: 'We recommend the agent says it is the project’s assistant at the start of the call. Buyers who want a person are transferred or called back by the sales team.' },
      { q: 'Can it quote prices and availability?', a: 'Only from the price list and inventory you approve and keep updated. If a question goes beyond that material, the agent says a salesperson will confirm.' },
      { q: 'How long does it take to set up?', a: 'Aperture Studio confirms the timeline after a short scoping call. Simple automations typically ship in 2 to 3 days.' },
    ],
    related: [
      { label: 'AI voice agent development', href: '/services/ai-voice-agent-development' },
      { label: 'WhatsApp chatbot development', href: '/services/whatsapp-chatbot-development' },
      { label: 'Best AI automation companies for real estate in India', href: '/guides/best-ai-automation-real-estate-india' },
      { label: 'AI calling cost calculator', href: '/tools/ai-calling-cost-calculator' },
    ],
  },
  {
    slug: 'education', wave: 2, name: 'Education and coaching',
    blurb: 'Admission enquiries, counselling and demo class bookings, fee reminders.',
    title: 'AI Calling for Coaching Institutes and Schools in India',
    h1: 'AI calling for coaching institutes and schools',
    keyword: 'ai for coaching institutes india',
    description: 'How coaching institutes, schools and edtech companies in India use AI voice agents and WhatsApp automation for admission enquiries, counselling bookings, fee reminders and parent updates. Built by Aperture Studio.',
    answer: 'Aperture Studio sets up AI calling for coaching institutes, schools and edtech companies in India. The agent calls every admission enquiry in Hindi, English or a regional language we have tested with you, and passes interested students to a counsellor. Calling starts from ₹2 a minute, depending on volume and languages. A voice agent or WhatsApp assistant answers enquiries about courses, batches and fees, books counselling sessions and demo classes, and follows up with students and parents, while the counselling team handles the decision conversations.',
    jobs: [
      { t: 'Admission enquiries', d: 'Students and parents ask about courses, batch timings, eligibility and fees on WhatsApp or by phone. The assistant answers from your prospectus and fee structure and records the enquiry.' },
      { t: 'Counselling and demo class booking', d: 'Interested students are offered counselling slots or a demo class, booked into the counsellor’s calendar and reminded before it starts.' },
      { t: 'Follow-up during the admission season', d: 'Enquiries that have not enrolled are called back before batch start dates and scholarship test deadlines.' },
      { t: 'Fee reminders', d: 'Instalment reminders go out on WhatsApp before the due date, with a payment link, and a call follows if the instalment is still open.' },
      { t: 'Parent updates', d: 'Attendance, test results and schedule changes are sent to parents as WhatsApp messages from your own records.' },
      { t: 'Re-engaging past students', d: 'Students from earlier courses are told about the next level or a new batch when it opens.' },
    ],
    flow: {
      h: 'Example: an admission enquiry for a weekend batch',
      steps: [
        'A parent messages on WhatsApp on Sunday evening asking about the weekend batch for Class 11.',
        'The assistant replies with the batch days, timings, fee and the next start date, taken from the institute’s current schedule.',
        'It asks the student’s school, board and target exam, and offers a counselling slot or a free demo class.',
        'The parent picks a demo class. The booking goes into the institute’s system and a reminder is sent the day before.',
        'After the demo class, a counsellor sees the enquiry with the answers attached and calls to discuss enrolment.',
      ],
    },
    sections: [
      { h: 'Where the time goes in admissions', p: [
        'During admission season, counsellors spend much of the day repeating the same answers about fees, timings and eligibility, and enquiries that arrive after hours wait until morning. Automating the repeated answers and the bookings gives counsellors more time for the families who are close to deciding.',
      ] },
      { h: 'Working with parents and students', p: [
        'Parents often prefer a call in Hindi or a regional language, while students prefer WhatsApp. The same assistant can do both, and it passes anything about a specific child’s performance, refunds or complaints to a person.',
      ] },
      { h: 'What we need from you to start', p: [
        'Your course list, batch schedule and fee structure, the questions counsellors answer most, how enquiries reach you today, and where enrolled students are recorded, such as an enrolment portal, a CRM or a spreadsheet.',
      ] },
    ],
    proof: [
      { slug: 'roccs-academy', name: 'ROCCS’ Academy', why: 'Brand identity and website for a coaching institute, plus the student enrolment portal and the course management system the staff use day to day.' },
    ],
    faqs: [
      { q: 'Can the assistant answer fee and batch questions correctly?', a: 'It answers only from the schedule and fee structure you give it. When those change, the assistant changes with them, and anything it is not sure about goes to a counsellor.' },
      { q: 'Does it work with LeadSquared or our CRM?', a: 'Yes. Aperture Studio connects the assistant to the CRM or enrolment system you already use, so enquiries, bookings and call summaries land where your counsellors work.' },
      { q: 'Can it call in regional languages?', a: 'Yes. Aperture Studio builds voice agents in Hindi, English and regional languages.' },
      { q: 'What does WhatsApp messaging cost for fee reminders?', a: 'Fee reminders are usually utility messages on Meta’s rate card. The WhatsApp API cost calculator shows the charge for your volume.' },
    ],
    related: [
      { label: 'ROCCS’ Academy case study', href: '/work/roccs-academy' },
      { label: 'AI receptionist', href: '/services/ai-receptionist' },
      { label: 'WhatsApp API cost calculator', href: '/tools/whatsapp-api-cost-calculator' },
      { label: 'Custom CRM development', href: '/services/custom-crm-development' },
    ],
  },
  {
    slug: 'lending-nbfc', wave: 2, name: 'Lending and NBFCs',
    blurb: 'EMI reminder calls, loan enquiry qualification, document chasing and status updates.',
    title: 'AI Calling and Automation for NBFCs and Lenders in India',
    h1: 'AI calling and automation for NBFCs and lenders',
    keyword: 'ai automation for nbfc india',
    description: 'EMI reminder calls, loan enquiry calls, document collection and application updates for NBFCs and lenders in India, with AI calling from ₹2 a minute. Built by Aperture Studio.',
    answer: 'Lenders use AI and automation to move applications along without adding staff: qualifying loan enquiries, chasing missing documents, telling borrowers where their application stands and calling borrowers before an EMI is due. Aperture Studio builds this around your loan system, with calling from ₹2 a minute depending on volume and languages. Every script and calling rule follows what your compliance team approves.',
    jobs: [
      { t: 'Loan enquiry qualification', d: 'New enquiries are called or messaged to confirm the loan type, amount, income type and location before a loan officer spends time on them.' },
      { t: 'Document collection', d: 'Borrowers are told exactly which documents are missing and reminded until they upload them, with the upload link in the message.' },
      { t: 'Application status', d: 'Borrowers can ask where their application is on WhatsApp or by phone and get the current stage from your loan system, instead of calling the branch.' },
      { t: 'Repayment reminders', d: 'Reminders go out before the EMI date on the channel and at the times your policy allows, with escalation to a person for anything beyond a reminder.' },
      { t: 'Branch and field appointments', d: 'Visits for verification or document pickup are scheduled and confirmed with the borrower.' },
      { t: 'Internal workflow', d: 'Applications move between sourcing, credit and disbursement teams with each hand-off recorded, so nothing waits in an inbox.' },
    ],
    flow: {
      h: 'Example: a business loan application with missing documents',
      steps: [
        'A borrower applies through the website and the application is created in the loan portal.',
        'The automation checks the uploads against the document list for that loan type and finds the last six months of bank statements missing.',
        'A WhatsApp message lists the missing document with the upload link. If nothing arrives in two days, a voice reminder follows.',
        'Once uploaded, the application moves to credit review and the borrower is told the new stage.',
        'Questions about eligibility, rates or rejection go to a loan officer, never to the assistant.',
      ],
    },
    sections: [
      { h: 'Compliance comes first', p: [
        'Calls and messages to borrowers are regulated, and each lender has its own fair practices code. We build only to the scripts, calling hours and escalation rules your compliance team signs off, keep a record of every call and message, and leave decisions about credit and recovery with people.',
        'Borrower data stays in the systems you control. The assistant reads the application stage it needs and nothing more.',
      ] },
      { h: 'RBI and TRAI rules that affect these calls', p: [
        'RBI’s amended conduct rules for NBFCs apply from 1 January 2027. Staff and recovery agents may contact a borrower only between 8 am and 7 pm unless the borrower has asked otherwise. A borrower’s request not to be called at a particular time should normally be respected. NBFCs must log the time and number of recovery calls and keep recordings for six months, or until a court case ends.',
        'TRAI requires NBFCs to make service and transactional calls from 1600-series numbers. The deadlines were 1 February 2026 for NBFCs with assets above ₹5,000 crore and 1 March 2026 for the rest. Promotional calls must come from 140-series numbers.',
        'We set the calling window, number series, recording notice and call log to the policy your compliance team gives us. This page is a summary, so check the source documents below.',
      ] },
      { h: 'What it costs compared with manual calling', p: [
        'Reminder calls are usually already paid for, as salaries, dialer seats or an outside agency. Divide that monthly bill by the minutes spent connected to borrowers to get your current rate, then compare it with a per-minute quote for the same calls.',
        'Our AI calling starts from ₹2 a minute, depending on volume and languages. The build and any hosting on your own servers are quoted separately.',
      ] },
      { h: 'What we need from you to start', p: [
        'Your loan products and document checklists, the stages an application goes through, the approved wording for each message and call, the hours and channels allowed for reminders, and access to the loan portal or LOS where applications live.',
      ] },
    ],
    proof: [
      { slug: 'rsvd-capital', name: 'RSVD Capital', why: 'Brand, website and a borrower-facing loan management portal with application tracking for a microfinance company, plus AI integration and workflow automation.' },
    ],
    sources: [
      { label: 'RBI: NBFC Responsible Business Conduct, Third Amendment Directions, 2026', href: 'https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=13672' },
      { label: 'TRAI: direction on 1600-series numbers, 19 November 2025', href: 'https://www.trai.gov.in/sites/default/files/2025-11/Direction_19112025_0.pdf' },
      { label: 'TRAI: how the 1600 and 140 series work, 10 July 2026', href: 'https://trai.gov.in/sites/default/files/2026-07/PR_No91of2026.pdf' },
    ],
    faqs: [
      { q: 'Can AI make collection calls?', a: 'Aperture Studio builds reminder calls and messages only to scripts and hours your compliance team approves, and hands anything beyond a reminder to a person. Recovery decisions stay with your team.' },
      { q: 'Does RBI approve AI calling vendors?', a: 'The 2026 amendment does not mention AI calling or list approved vendors. It places the duties on the NBFC, including for the recovery agencies it uses, so ask a vendor to show how its system handles calling hours, call logs, recordings and identity checks.' },
      { q: 'What time can an NBFC call a borrower about a repayment?', a: 'Under RBI’s rules, between 8 am and 7 pm, unless the borrower has expressly asked to be contacted at another time. The AI agent is set to call only inside the window you approve.' },
      { q: 'How much does AI calling cost for an NBFC?', a: 'Our calling rates start from ₹2 a minute, depending on volume and languages. The build is quoted separately after a short call.' },
      { q: 'Can borrowers check application status on WhatsApp?', a: 'Yes. The assistant reads the current stage from your loan portal or LOS and replies on WhatsApp, so borrowers do not need to call the branch.' },
      { q: 'Where is borrower data stored?', a: 'In the systems you already control. The automation reads and writes only the fields each step needs.' },
      { q: 'Do you build the loan portal as well?', a: 'Yes. For RSVD Capital, Aperture Studio built the borrower-facing loan management portal with application tracking alongside the automation.' },
    ],
    related: [
      { label: 'AI calling and automation for loan DSAs', href: '/industries/loan-dsa' },
      { label: 'AI calling software', href: '/services/ai-calling-software' },
      { label: 'AI for NBFC collections: companies compared', href: '/guides/best-ai-automation-microfinance-nbfc-india' },
      { label: 'AI automation services', href: '/services/ai-automation-agency-india' },
      { label: 'Custom CRM development', href: '/services/custom-crm-development' },
    ],
  },
  {
    slug: 'loan-dsa', wave: 1, name: 'Loan DSAs',
    blurb: 'Lead calling, document follow-up on WhatsApp, lender file tracking and payouts.',
    title: 'Loan DSA Software in India: AI Calling, WhatsApp and CRM',
    h1: 'AI calling, WhatsApp and CRM for loan DSAs',
    keyword: 'loan dsa software',
    description: 'AI calling from ₹2 a minute, WhatsApp document follow-up and custom software for loan DSAs in India, connected to the dialer and CRM you already use. Built by Aperture Studio.',
    answer: 'Loan DSAs use AI calling to reach every new enquiry, ask the first eligibility questions and pass interested borrowers to a loan officer. WhatsApp follow-up collects the documents, and one system tracks each file by lender until the payout arrives. Aperture Studio builds this around the dialer and CRM you already run, with calling from ₹2 a minute depending on volume and languages.',
    jobs: [
      { t: 'First call to every lead', d: 'The agent calls leads from your ads, website and referral partners, confirms the loan type, amount, city, employment and existing EMIs, and records the answers.' },
      { t: 'Transfer of interested borrowers', d: 'A borrower who qualifies is transferred to a loan officer while still on the line, or booked for a callback with the answers already filled in.' },
      { t: 'Document collection', d: 'WhatsApp messages list the documents still missing for that loan type and lender, and reminders stop when the file is complete.' },
      { t: 'Lender file tracking', d: 'Each application shows its lender, stage, open queries and next action, so two people do not chase the same file.' },
      { t: 'Old lead lists', d: 'Leads that went quiet are called again when a new product or lender fits them, if they have agreed to be contacted.' },
      { t: 'Payout tracking', d: 'Disbursed cases are matched to the payout you expect from each lender and the share due to each connector, with unpaid items listed.' },
    ],
    flow: {
      h: 'Example: a personal loan enquiry from a Facebook ad',
      steps: [
        'A salaried borrower fills in the ad form and the lead enters the CRM.',
        'The AI agent calls, confirms the amount, city, monthly income and current EMIs, and answers basic questions from your approved script.',
        'The borrower matches your rules for two lenders, so the call goes to a loan officer with the answers on screen.',
        'WhatsApp asks for the salary slips and bank statement that are still missing.',
        'The officer submits the file, and the borrower gets a message at each new stage.',
        'After disbursal, the expected payout stays on the pending list until it is received.',
      ],
    },
    sections: [
      { h: 'What it costs compared with your calling team', p: [
        'A DSA usually pays for calling already, through telecaller salaries, dialer seats or an outside calling team. To compare, divide that monthly bill by the minutes your callers spend connected to borrowers. That gives your current cost per connected minute.',
        'Our AI calling starts from ₹2 a minute and the rate depends on volume and languages. As an example, 50,000 connected minutes a month at ₹2 is ₹1 lakh in calling charges. The build is quoted separately after a short call.',
        'Most teams keep their best callers for borrowers who are ready to apply and give the AI the first calls, repeat attempts and reminders.',
      ] },
      { h: 'Ready-made DSA software or a custom build', p: [
        'If you have a small team and need lead, file and payout tracking, a ready-made DSA CRM costs less and starts sooner. Our comparison of loan DSA CRMs lists published prices.',
        'A custom build makes sense when you run a calling floor, already have a dialer you want to keep, or need WhatsApp, ads, calling and payouts to work from one set of records.',
      ] },
      { h: 'Calling rules to settle first', p: [
        'TRAI requires promotional calls to come from 140-series numbers, with the sender registered with its telecom provider, and people who have blocked that category on DND do not receive them. Agree with each lender which calls you may make in its name, the approved script and how consent is recorded.',
        'The agent follows the script, the calling hours and the do-not-call list you give it. It does not promise approval, a rate or an amount.',
      ] },
    ],
    proof: [
      { slug: 'calling-24o7', name: 'Calling 24o7', why: 'Calling, CRM, call quality and incentives in one system for a 700-person BPO, with AI calling live on approved workflows in five languages and transfer to a person.' },
      { slug: 'rsvd-capital', name: 'RSVD Capital', why: 'A loan management portal for a microfinance company, where borrowers follow their application, along with the brand and website.' },
    ],
    sources: [
      { label: 'TRAI: how the 1600 and 140 series work, 10 July 2026', href: 'https://trai.gov.in/sites/default/files/2026-07/PR_No91of2026.pdf' },
    ],
    faqs: [
      { q: 'Who can set up AI calling for a loan DSA in India?', a: 'Aperture Studio does this for loan DSAs. We write the script with your team, connect the phone line, your dialer and your CRM, test it on real calls and adjust it after launch. A DSA that wants to write scripts and manage the calls itself can use a self-serve voice AI platform instead.' },
      { q: 'What is loan DSA software?', a: 'Software that helps a Direct Selling Agent manage borrower enquiries, documents, applications to several lenders, follow-ups and payouts. Some products add WhatsApp and AI calling.' },
      { q: 'Can AI call personal loan and business loan leads?', a: 'Yes. The agent asks the questions your team asks first, such as loan type, amount, city, income and existing EMIs, then transfers interested borrowers to a loan officer.' },
      { q: 'Does it work with the dialer we already have?', a: 'Usually, if your dialer supports SIP or offers an API. We check this on the first call before quoting.' },
      { q: 'How much does AI calling cost for a loan DSA?', a: 'Our calling rates start from ₹2 a minute, depending on volume and languages. The build is quoted separately.' },
      { q: 'Which languages can the agent speak?', a: 'Hindi, Hinglish, English and regional languages. Send us the languages your borrowers use and we will test them on real phone audio.' },
    ],
    related: [
      { label: 'Best loan DSA CRM software compared', href: '/guides/best-loan-dsa-crm-software-india' },
      { label: 'AI for NBFCs and lenders', href: '/industries/lending-nbfc' },
      { label: 'AI calling software', href: '/services/ai-calling-software' },
      { label: 'AI calling cost calculator', href: '/tools/ai-calling-cost-calculator' },
    ],
  },
  {
    slug: 'ecommerce-d2c', wave: 2, name: 'E-commerce and D2C',
    blurb: 'COD confirmation, order status, cart reminders, returns and exchanges.',
    title: 'AI Automation for E-commerce and D2C Brands in India: COD, Orders and Returns',
    h1: 'AI automation for e-commerce and D2C brands',
    keyword: 'ai automation for d2c brands india',
    description: 'How Indian e-commerce and D2C brands use AI calling and WhatsApp automation to confirm cash-on-delivery orders, answer order status questions, recover abandoned carts and handle returns. Built by Aperture Studio.',
    answer: 'D2C brands in India mostly automate the messages and calls around an order: confirming cash-on-delivery orders before they ship, answering “where is my order”, reminding shoppers about abandoned carts, and handling exchanges and returns. Most of it runs on WhatsApp, with a voice call for orders that need confirming.',
    jobs: [
      { t: 'COD order confirmation', d: 'Cash-on-delivery orders get a WhatsApp message or a short call asking the customer to confirm before the order is packed, so orders that would be refused at the door can be cancelled early.' },
      { t: 'Order status questions', d: 'Customers ask on WhatsApp and get the current status and tracking link from your store and courier data.' },
      { t: 'Abandoned cart reminders', d: 'Shoppers who left items in the cart get a reminder with a link back to it. These count as marketing messages on WhatsApp, so they are priced differently from order updates.' },
      { t: 'Failed delivery follow-up', d: 'When the courier reports a failed attempt, the customer is asked for a new time or an address correction.' },
      { t: 'Exchanges and returns', d: 'The assistant collects the order number, reason and photos, checks your return policy and creates the request for your team to approve.' },
      { t: 'Reviews and repeat orders', d: 'After delivery, customers are asked for a review, and repeat buyers hear about restocks of what they bought.' },
    ],
    flow: {
      h: 'Example: confirming a cash-on-delivery order',
      steps: [
        'A COD order is placed on the store and the order event reaches the automation.',
        'The customer gets a WhatsApp message with the order details and two buttons: confirm or cancel.',
        'If there is no reply within a few hours, a short voice call asks the same question in Hindi or English.',
        'Confirmed orders are released for packing. Cancelled ones are closed before any shipping cost is incurred.',
        'Orders the customer did not answer are flagged for your team to decide on.',
      ],
    },
    sections: [
      { h: 'Utility or marketing: why it matters for cost', p: [
        'On WhatsApp, Meta charges order confirmations and delivery updates as utility messages and cart reminders and offers as marketing messages, at a higher rate. Separating the two in your templates keeps the monthly bill predictable. The WhatsApp API cost calculator shows the difference for your volumes.',
      ] },
      { h: 'Works with your store', p: [
        'Most brands run on Shopify or a custom storefront with a payment gateway and a courier aggregator. The automation listens for order events from the store and reads tracking from the courier, so nothing has to be copied by hand.',
      ] },
      { h: 'What we need from you to start', p: [
        'Your store platform, payment and courier providers, your return and exchange policy, the WhatsApp number you want to use, and the share of orders that are cash on delivery today.',
      ] },
    ],
    proof: [
      { slug: 'vellar', name: 'Vellar', why: 'The complete website for a clothing brand, from the storefront to the payment gateway, so a visitor can go from browsing to buying without leaving the site.' },
    ],
    faqs: [
      { q: 'Does COD confirmation reduce returned orders?', a: 'It lets you cancel orders the customer no longer wants before they ship. How much that saves depends on your current refusal rate, so measure it for a few weeks before and after.' },
      { q: 'Can it work with Shopify?', a: 'Yes. Shopify sends order events by webhook, which the automation uses to start confirmation messages and status replies.' },
      { q: 'Will customers get too many messages?', a: 'Each message is tied to something the customer did, such as placing an order, and marketing messages follow the limits you set.' },
      { q: 'What does it cost to send these messages?', a: 'Meta charges per message by category. Use the WhatsApp API cost calculator for your order volume, then add the platform or hosting cost.' },
    ],
    related: [
      { label: 'Vellar case study', href: '/work/vellar' },
      { label: 'Best AI automation companies for D2C brands in India', href: '/guides/best-ai-automation-d2c-brands-india' },
      { label: 'WhatsApp API cost calculator', href: '/tools/whatsapp-api-cost-calculator' },
      { label: 'WhatsApp chatbot development', href: '/services/whatsapp-chatbot-development' },
    ],
  },
  {
    slug: 'interior-design', wave: 2, name: 'Interior design',
    blurb: 'One assistant for Instagram, WhatsApp, calls and the website, with every lead in one list.',
    title: 'AI Assistants and Automation for Interior Designers in India',
    h1: 'AI assistants and automation for interior designers',
    keyword: 'ai for interior designers india',
    description: 'How interior design studios in India use AI assistants on Instagram, WhatsApp, phone and their website to answer enquiries, qualify projects and book consultations. Built by Aperture Studio, with three interior clients.',
    answer: 'Interior design studios get enquiries on Instagram, WhatsApp, phone and the website, often outside working hours. An AI assistant answers on all of them, asks about the property, scope, budget and timeline, books a consultation, and keeps every lead in one list so the designers only take the conversations worth taking.',
    jobs: [
      { t: 'Instagram DM replies', d: 'People who message after seeing a post or reel get an answer at any hour, with the studio’s portfolio and next steps.' },
      { t: 'Project qualification', d: 'The assistant asks property type, carpet area, rooms in scope, budget range, possession date and city, which tells the studio whether the project fits.' },
      { t: 'Consultation and site visit booking', d: 'Qualified enquiries are offered consultation slots or a site measurement visit and booked into the designer’s calendar.' },
      { t: 'Inbound call answering', d: 'Calls that the studio misses are answered by a voice agent that takes the same details and arranges a call back.' },
      { t: 'One lead list', d: 'Every enquiry, from every channel, is kept in one list with its answers and stage, instead of scattered across phones and inboxes.' },
      { t: 'Client updates during a project', d: 'Clients get scheduled updates on site progress and upcoming decisions, such as material selection dates.' },
    ],
    flow: {
      h: 'Example: an Instagram enquiry for a 3 BHK apartment',
      steps: [
        'Someone messages the studio’s Instagram at 11 pm after seeing a living room reel.',
        'The assistant replies, shares two similar projects and asks about the apartment: city, carpet area, possession date and which rooms they want done.',
        'It asks for a budget range and explains, from the studio’s own material, what is included in a full home project.',
        'If the project fits, it offers consultation slots and moves the conversation to WhatsApp to confirm the booking.',
        'The designer sees the lead in the studio’s inbox the next morning, with every answer and the booked slot.',
      ],
    },
    sections: [
      { h: 'Answering only from approved facts', p: [
        'Interior projects are priced and scoped differently by every studio. The assistant answers only from the facts, portfolio and process the studio approves, and leaves pricing beyond those ranges and design advice to the designers.',
      ] },
      { h: 'What we need from you to start', p: [
        'The channels enquiries arrive on, your portfolio links, the questions you ask on a first call, the project types and budget ranges you take on, and the designer calendars to book into.',
      ] },
    ],
    proof: [
      { slug: 'interioarty', name: 'InterioArty', why: 'Arty, a website assistant for a Pune interior studio that answers from approved facts, collects the brief and hands the lead to the team on WhatsApp.' },
      { slug: 'livedelite-interiors', name: 'LiveDelite Interiors', why: 'One AI system answering Instagram DMs, WhatsApp and inbound calls at any hour, with every lead in one list and handover to the team.' },
      { slug: 'ch-plus-partners', name: 'CH Plus Partners', why: 'A scroll-driven 3D website for a Hyderabad studio that walks visitors from an empty plot to a finished villa.' },
    ],
    faqs: [
      { q: 'Can the assistant reply to Instagram DMs?', a: 'Yes. For LiveDelite Interiors, Aperture Studio built one AI system that answers Instagram DMs, WhatsApp and inbound calls, with every lead in one list.' },
      { q: 'Will it give clients a price?', a: 'Only the ranges and inclusions you approve. Detailed quotes stay with your designers.' },
      { q: 'Can it go on our website too?', a: 'Yes. InterioArty’s assistant, Arty, runs on its website with a one-line embed and hands qualified leads to the team on WhatsApp.' },
      { q: 'How long does it take?', a: 'Aperture Studio confirms the timeline after a short scoping call. Simple automations typically ship in 2 to 3 days.' },
    ],
    related: [
      { label: 'LiveDelite Interiors case study', href: '/work/livedelite-interiors' },
      { label: 'InterioArty case study', href: '/work/interioarty' },
      { label: 'Best AI automation companies for interior designers in India', href: '/guides/best-ai-automation-interior-design-india' },
      { label: 'AI receptionist', href: '/services/ai-receptionist' },
    ],
  },
  {
    slug: 'clinics', wave: 2, name: 'Clinics and healthcare',
    blurb: 'Appointment booking, reminders and rescheduling on calls and WhatsApp.',
    title: 'AI Receptionist for Clinics in India: Calls and WhatsApp',
    h1: 'AI receptionist for clinics in India',
    keyword: 'ai receptionist for clinics india',
    description: 'Aperture Studio sets up AI receptionists for clinics in India. They answer missed and after-hours calls, book appointments across branches and confirm on WhatsApp.',
    answer: 'Aperture Studio sets up AI receptionists for clinics in India, from a single practice to several branches that share one front desk. The receptionist answers the calls your staff miss and the calls that come after closing, in Hindi, English or a regional language we have tested with you. It books the appointment, confirms it on WhatsApp and passes anything clinical to your team.',
    jobs: [
      { t: 'Appointment booking', d: 'Patients book by calling or messaging on WhatsApp. The receptionist offers slots from the doctor’s schedule and confirms the booking.' },
      { t: 'Reminders and rescheduling', d: 'Patients get a reminder before the appointment and can reschedule or cancel by replying, which frees the slot for someone else.' },
      { t: 'Routine questions', d: 'Timings, consultation fees, location, parking and what to bring are answered from the clinic’s own information.' },
      { t: 'Calls the front desk misses', d: 'Calls during busy hours or after closing are answered instead of going unanswered.' },
      { t: 'Enquiries from ads', d: 'People who fill a Meta lead form for a treatment or package are contacted within minutes and offered a consultation.' },
      { t: 'Follow-up after a visit', d: 'Patients get follow-up reminders the doctor has set, such as a review visit or a repeat test date.' },
    ],
    flow: {
      h: 'Example: an evening call to book a consultation',
      steps: [
        'A patient calls the clinic at 8:30 pm, after the front desk has closed.',
        'The AI receptionist answers, asks which doctor or treatment they want, and offers the next available slots.',
        'The patient picks a slot. The booking goes into the clinic’s schedule and a WhatsApp confirmation follows with the address.',
        'If the patient asks about symptoms or medication, the receptionist does not advise. It offers a call back from the clinic staff and logs the request.',
        'The day before, a reminder goes out with an option to reschedule.',
      ],
    },
    sections: [
      { h: 'Answering only the calls your desk misses', p: [
        'The clinic can keep its published number. Calls ring at the desk first, and call forwarding sends them to the AI receptionist when the line is busy, nobody picks up or the clinic is closed. We check with you that your phone operator supports this before quoting.',
        'In the morning the desk sees one list: who called, what they wanted, what was booked and who is waiting for a person to ring back.',
      ] },
      { h: 'Several clinics sharing one front desk', p: [
        'With more than one branch, the difficult part is the schedule. The same doctor may sit at one branch on Monday and another on Thursday, and a slot offered at the wrong address costs the patient a trip. We set up each doctor’s days by branch, and the receptionist confirms the branch before it offers a time.',
        'As an example, take three clinics in Gurgaon with two receptionists between them. The desk keeps answering while it can, and the AI takes the overflow:',
      ], table: { head: ['Call', 'What the AI receptionist does', 'What the receptionists do'], rows: [
        ['New booking while both lines are busy', 'Asks for the branch and doctor, offers open slots there and books one', 'Nothing, unless the patient asks for a person'],
        ['Doctor moves from one branch to another that day', 'Calls or messages the booked patients and offers the new address or another day', 'Update the schedule and ring patients who did not answer'],
        ['Patient asks for a report or a bill', 'Takes the name, number and branch', 'Send the document after checking who is asking'],
        ['Patient describes pain or bleeding', 'Gives your emergency instruction and alerts the person on duty', 'Call back at once'],
      ] } },
      { h: 'Ready-made clinic product or a system built for you', p: [
        'One clinic with a simple calendar can often start with a ready-made product, and it will usually cost less than a custom build. We read the two prices below on the companies’ own pages on 1 January 2027.',
      ], table: { head: ['Option', 'Published price', 'When it fits'], rows: [
        ['Pluxo', '₹2,999 a month plus GST on the monthly plan, with 250 call minutes', 'A clinic that wants a monthly plan for calls and WhatsApp booking'],
        ['AgentIQ voice agent', 'From ₹14,999 a month and ₹29,999 setup, plus GST, with 250 minutes', 'A single clinic that needs inbound calls answered in Hindi and English'],
        ['Aperture Studio', 'Calling from ₹2 a minute, depending on volume and languages. The build is quoted after a short call', 'Several branches, your own practice software, or calls, WhatsApp, Instagram and ad enquiries in one list'],
      ] } },
      { h: 'How to estimate your call minutes', p: [
        'Ask your phone operator or reception for one normal week of calls, and count the ones nobody answered. Suppose three branches miss 40 calls a day between them. At two minutes a call over 26 working days, that is 2,080 minutes a month for the AI to cover. WhatsApp messages and the phone line are charged separately.',
        'Send us the real count and we can quote on it.',
      ] },
      { h: 'No medical advice', p: [
        'India’s Telemedicine Practice Guidelines say that platforms based on AI may not counsel patients or prescribe medicines, and that only a registered medical practitioner can. The receptionist is therefore limited to scheduling and information.',
        'You write the instruction it gives in an urgent situation, such as your emergency number or the nearest hospital, and choose who on your staff is alerted.',
      ] },
      { h: 'Patient data', p: [
        'Patient details are personal data under India’s Digital Personal Data Protection Act, 2023. We keep them in the systems the clinic controls and collect only what a booking needs.',
      ] },
      { h: 'What we need from you to start', p: [
        'Doctor schedules and how appointments are booked today, consultation fees and timings, the questions the front desk answers most, and the rules for which calls must go straight to a person.',
      ] },
    ],
    proof: [
      { slug: 'livedelite-interiors', name: 'LiveDelite Interiors', why: 'An AI front desk for an interiors company. It picks up phone calls, WhatsApp and Instagram at any hour and hands over to a person, which is the same job a clinic’s front desk needs done.' },
      { slug: 'calling-24o7', name: 'Calling 24o7', why: 'AI calling on approved workflows in five languages, with transfer to a person, inside the system a 700-person BPO runs on.' },
    ],
    sources: [
      { label: 'Telemedicine Practice Guidelines, 25 March 2020, section 5.4', href: 'https://esanjeevani.mohfw.gov.in/assets/guidelines/Telemedicine_Practice_Guidelines.pdf' },
      { label: 'Pluxo pricing', href: 'https://www.pluxo.ai/pricing' },
      { label: 'AgentIQ pricing', href: 'https://agentiq.co.in/pricing' },
    ],
    faqs: [
      { q: 'Which company can set up an AI receptionist for a clinic in India?', a: 'Aperture Studio, an AI automation studio of two founders in Gurugram, sets these up for clinics that need calls, WhatsApp and their own schedule connected. A single clinic that wants a fixed monthly plan can also look at a ready-made product such as Pluxo or AgentIQ.' },
      { q: 'We miss patient calls after clinic hours. How do we make sure every call is answered?', a: 'Forward calls to an AI receptionist when the clinic is closed or the line is busy. It answers, books the next open slot and leaves your staff a list of anyone who needs a call back.' },
      { q: 'Can one AI receptionist cover three clinics?', a: 'Yes. It keeps a schedule for each branch, asks the patient which one they want and books the doctor there. All branches share one list, so two receptionists can work from the same record.' },
      { q: 'Can you visit our clinic in Gurgaon?', a: 'Yes. Aperture Studio is in Gurugram, and most Gurgaon projects can begin with a visit. For clinics elsewhere we scope the work on a call.' },
      { q: 'Will patients know they are talking to AI?', a: 'We recommend that it says so in its first sentence and offers a person to anyone who asks for one.' },
      { q: 'Can an AI receptionist book appointments on WhatsApp?', a: 'Yes. It offers slots from the doctor’s schedule, books the appointment and sends a confirmation and a reminder.' },
      { q: 'What happens with medical questions?', a: 'The receptionist does not give medical advice. It passes clinical questions to the clinic’s staff and follows the clinic’s rules for urgent cases.' },
      { q: 'Does it work with our practice software?', a: 'If your software has an API or a calendar the receptionist can read and write, Aperture Studio connects to it. If not, bookings can go into a shared calendar your staff already use.' },
      { q: 'Can it speak Hindi with patients?', a: 'Yes, and Hinglish and English. For a regional language, tell us which ones your patients use and we will test them on real phone calls before launch.' },
    ],
    related: [
      { label: 'AI receptionist', href: '/services/ai-receptionist' },
      { label: 'AI automation agency in Gurugram', href: '/services/ai-automation-agency-gurugram' },
      { label: 'WhatsApp chatbot development', href: '/services/whatsapp-chatbot-development' },
      { label: 'AI calling cost calculator', href: '/tools/ai-calling-cost-calculator' },
      { label: 'WhatsApp API cost calculator', href: '/tools/whatsapp-api-cost-calculator' },
    ],
  },
  {
    slug: 'marketing-agencies', wave: 2, name: 'Marketing agencies',
    blurb: 'Client status answers, approval chasing and first-draft research for decks.',
    title: 'AI Automation for Marketing Agencies in India',
    h1: 'AI automation for marketing agencies',
    keyword: 'ai automation for marketing agencies india',
    description: 'How Indian marketing and creative agencies use AI to answer client status questions, chase approvals, keep follow-ups from slipping and draft research for decks. Built by Aperture Studio.',
    answer: 'An agency loses hours to the same few things: clients asking where their work stands, approvals that stall, follow-ups nobody sent and research that has to be gathered before a deck can start. AI can take the repetitive part of each. A status assistant answers from your project tracker, a reminder flow chases approvals, and a research agent drafts a first pass with its sources for your team to edit.',
    jobs: [
      { t: 'Client status answers', d: 'The assistant answers "where is my deck?" and "when is the shoot?" on WhatsApp or email from your project tracker, and passes anything it cannot find to the account manager.' },
      { t: 'Approval chasing', d: 'When a draft has been with a client for two days, a polite reminder goes out in the channel the client actually uses, and the account manager is told if there is still no reply.' },
      { t: 'Follow-ups after calls', d: 'Meeting notes become a list of tasks with owners and dates, and the follow-up email is drafted for the account manager to send.' },
      { t: 'First-draft research for decks', d: 'Given a brief, an agent gathers category facts, competitor positioning and recent campaigns, and returns a draft with the source of every claim. Your team checks and edits it.' },
      { t: 'Weekly client updates', d: 'A short summary of what was done and what is next is drafted from the tracker each week, ready for review before it goes out.' },
      { t: 'Reporting handoffs', d: 'Numbers from ad platforms and analytics are pulled into the report template, so the analyst spends the time on the commentary.' },
    ],
    flow: {
      h: 'Example: a client asks for an update on a Friday evening',
      steps: [
        'The client messages the agency WhatsApp number asking whether the campaign deck is ready.',
        'The assistant reads the project tracker, sees the deck is in internal review with a Monday delivery date, and replies with that.',
        'It logs the question on the project so the account manager sees what the client asked.',
        'If the client asks for something outside the tracker, such as a change in scope, the assistant says the account manager will reply and flags the message instead of answering.',
        'On Monday the account manager starts with the context in front of them.',
      ],
    },
    sections: [
      { h: 'Where it fits in an agency', p: [
        'Most agencies already keep projects somewhere: a tracker, a sheet, a board. The automation reads from that, so the team keeps working the way it does today. Nothing needs to be moved to a new tool for the assistant to be useful.',
        'The agent drafts and the person decides. Client-facing messages that carry a commitment, a price or a change of scope go through your team before they go out.',
      ] },
      { h: 'Research drafts need a human check', p: [
        'An AI research draft is a starting point. It saves the hours of searching and copying, but a person should confirm the figures and the framing before anything reaches a client. We build the agent to return the source beside each claim so that check is quick.',
      ] },
      { h: 'If you resell this to your own clients', p: [
        'Some agencies want to offer automation to their clients without building a team for it. Aperture Studio works behind agencies in that way, with the agency holding the client relationship. See the studio page for how that works.',
      ] },
      { h: 'What we need from you to start', p: [
        'Where projects and deadlines are tracked today, the channels clients use to message you, two or three examples of the questions asked most often, and your rules for what the assistant may answer on its own.',
      ] },
    ],
    faqs: [
      { q: 'Can an AI assistant answer client status questions for an agency?', a: 'Yes, when project status lives somewhere it can read, such as a tracker, a sheet or a board. It answers from that record and hands anything outside it to the account manager.' },
      { q: 'Will it send things to clients without my team seeing them?', a: 'Only what you allow. Routine replies such as status can go out on their own. Anything with a price, a commitment or a scope change is drafted for your team to approve.' },
      { q: 'Can it write research for our decks?', a: 'It can draft a first pass with the source of each claim. Your team should check the facts and the framing before it is used with a client.' },
      { q: 'Which tools does it work with?', a: 'Aperture Studio builds on n8n and custom code and connects to tools that have an API or a way to export data. We confirm what connects during scoping.' },
      { q: 'How long does it take to set up?', a: 'Aperture Studio confirms the timeline after a short scoping call. Simple automations typically ship in 2 to 3 days.' },
    ],
    related: [
      { label: 'n8n automation services', href: '/services/n8n-automation-services' },
      { label: 'AI agent development', href: '/services/ai-agent-development' },
      { label: 'Working with Aperture as an agency partner', href: '/studio' },
      { label: 'Automation savings calculator', href: '/tools/automation-savings-calculator' },
    ],
  },
];

export const industryBySlug = (slug: string) => INDUSTRIES.find((i) => i.slug === slug);
