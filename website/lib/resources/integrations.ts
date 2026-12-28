// Integration pages at /integrations/<slug> (wave 3). Every statement about another product comes from that product's
// own documentation, linked in `sources` and checked on CHECKED. We do not claim a past build of an integration unless
// lib/data.ts shows it; pages describe what we build and how the connection works.
import type { Faq } from './tools';

export const INTEGRATIONS_CHECKED = '6 December 2026';

export type Integration = {
  slug: string; wave: number; name: string; vendor: string; vendorUrl: string; blurb: string;
  title: string; h1: string; description: string; keyword: string;
  answer: string;
  how: string[];                            // how the connection works, from the vendor's docs
  builds: { t: string; d: string }[];       // what we build with it
  limits: string[];                         // things to know before building
  sources: { label: string; url: string }[];
  faqs: Faq[];
  related: { label: string; href: string }[];
};

export const INTEGRATIONS: Integration[] = [
  {
    slug: 'zoho-crm', wave: 3, name: 'Zoho CRM', vendor: 'Zoho', vendorUrl: 'https://www.zoho.com/crm/',
    blurb: 'Call new Zoho leads within minutes and write the outcome back to the record.',
    title: 'AI Calling for Zoho CRM: Call Leads and Update Records',
    h1: 'AI calling for Zoho CRM',
    keyword: 'zoho crm ai calling integration',
    description: 'An AI agent that calls new Zoho CRM leads within minutes, saves the answers and call summary to the record and books the meeting. Calling from ₹2 a minute. Set up by Aperture Studio in India.',
    answer: 'Aperture Studio sets up AI agents that call every new lead in Zoho CRM and save the answers, a call summary and the next step to the same record. You keep your Zoho setup. Calling starts from ₹2 a minute, depending on volume and languages, and the setup is quoted separately. Zoho’s workflow rules send a webhook when a lead is created or changes, which starts a call or WhatsApp message, and Zoho’s REST API lets the agent read the full record and write back the outcome, a call summary and the next step.',
    how: [
      'Zoho CRM workflow rules can trigger a webhook when a record is created, edited or meets a condition. The webhook carries selected fields from the record to a URL you choose.',
      'Zoho documents a limit of 6 webhooks per workflow rule (1 instant and 5 time-based) and up to 10 CRM fields per webhook, so the agent usually receives the record ID and fetches the rest through the API.',
      'The Zoho CRM REST API is used to read leads, contacts and deals, update fields, add notes and create tasks or meetings.',
    ],
    builds: [
      { t: 'Instant first call or message', d: 'A new lead in Zoho triggers a voice call or WhatsApp message within minutes, in Hindi, English or a regional language.' },
      { t: 'Outcome written back', d: 'After the conversation, the lead status, answers to qualifying questions and a short call summary are saved to the Zoho record as fields and a note.' },
      { t: 'Meetings booked', d: 'If the lead agrees to a meeting or site visit, it is created against the record and the owner is notified.' },
      { t: 'Follow-up tasks', d: 'Leads that ask for a call back get a task assigned to the right salesperson with the time they asked for.' },
    ],
    limits: [
      'Because of the field limit on webhooks, plan for an API call to fetch the full record.',
      'Decide which fields the agent may change. Most teams let it update status and qualification fields and leave ownership and deal values to people.',
    ],
    sources: [
      { label: 'Zoho CRM help: webhooks', url: 'https://help.zoho.com/portal/en/kb/crm/automate-business-processes/actions/articles/webhooks-workflow' },
      { label: 'FactoryJet: AI automation with Tally and Zoho', url: 'https://factoryjet.com/ai-automation' },
    ],
    faqs: [
      { q: 'Who can set up AI calling with Zoho CRM in India?', a: 'Aperture Studio does. We write the call script with you, connect the phone line and Zoho CRM, test in the languages your customers speak and adjust the script after the first real calls.' },
      { q: 'Does this suit a small team?', a: 'Yes. A small sales team can start with one job, such as calling every new lead once and creating a follow-up task, and add WhatsApp or more call types later.' },
      { q: 'Can an AI agent call leads as soon as they enter Zoho CRM?', a: 'Yes. A Zoho workflow rule sends a webhook when the lead is created, which starts the call or message within minutes.' },
      { q: 'Does it need a paid Zoho plan?', a: 'Workflow rules and webhooks depend on your Zoho CRM edition. Check your edition’s automation features, or ask us to check during scoping.' },
      { q: 'Can call recordings go into Zoho?', a: 'A summary and the outcome are written to the record. A link to the recording can be stored too, with the recording kept where your policy says.' },
    ],
    related: [
      { label: 'AI voice agent development', href: '/services/ai-voice-agent-development' },
      { label: 'AI calling cost calculator', href: '/tools/ai-calling-cost-calculator' },
      { label: 'Custom CRM development', href: '/services/custom-crm-development' },
    ],
  },
  {
    slug: 'leadsquared', wave: 3, name: 'LeadSquared', vendor: 'LeadSquared', vendorUrl: 'https://www.leadsquared.com',
    blurb: 'Capture leads without duplicates, call them and log every conversation.',
    title: 'AI Calling for LeadSquared: Call Every New Lead in Minutes',
    h1: 'AI calling for LeadSquared',
    keyword: 'leadsquared ai calling integration',
    description: 'An AI agent that calls new LeadSquared leads within minutes, including leads from Facebook ads, and logs each conversation on the lead. Calling from ₹2 a minute. Set up by Aperture Studio in India.',
    answer: 'Aperture Studio sets up AI agents that call new LeadSquared leads within minutes, including leads from Facebook and Google ads, and log the outcome and summary on the lead. Calling starts from ₹2 a minute, depending on volume and languages, and the setup is quoted separately. LeadSquared has a lead capture API that creates or updates a lead in one call and handles duplicates, and webhooks that fire on events in your account. An AI agent uses the webhook to start a call or message and the API to write the result back to the lead.',
    how: [
      'LeadSquared’s Lead.Capture API combines create, update and create-or-update in one call, with a LeadUpdateBehavior setting that controls how existing leads are updated, so duplicates are handled without extra code.',
      'Webhooks are set up under My Account, Settings, API and Webhooks, or through the API, and call a URL when the chosen event happens.',
      'LeadSquared documents a rate limit of 25 API calls in 5 seconds, so high-volume flows batch their updates or use its async API.',
    ],
    builds: [
      { t: 'Leads from any source, without duplicates', d: 'Enquiries from WhatsApp, calls, website chat or other tools are captured into LeadSquared with the duplicate rules you choose.' },
      { t: 'First call within minutes', d: 'A new lead triggers a voice call or WhatsApp message that asks your qualification questions.' },
      { t: 'Conversations logged', d: 'Each call or chat is recorded on the lead with the outcome and summary, so counsellors and sales see it in their usual view.' },
      { t: 'Stage-based follow-up', d: 'Leads that stall at a stage are contacted again on the schedule you set.' },
    ],
    limits: [
      'Plan around the documented API rate limit for large lead lists.',
      'LeadSquared verifies a webhook endpoint without sending a payload, so the receiving service must answer that check correctly.',
    ],
    sources: [
      { label: 'LeadSquared API: capture leads', url: 'https://apidocs.leadsquared.com/capture-lead' },
      { label: 'LeadSquared API: webhooks', url: 'https://apidocs.leadsquared.com/webhooks/' },
    ],
    faqs: [
      { q: 'Who can set up AI calling for LeadSquared in India?', a: 'Aperture Studio does. We write the call script with you, connect the phone line and LeadSquared, test in the languages your leads speak and adjust the script after the first real calls.' },
      { q: 'Can an AI agent call LeadSquared leads automatically?', a: 'Yes. A webhook from LeadSquared starts the call when a lead is created or reaches a stage, and the outcome is written back to the lead.' },
      { q: 'Will it create duplicate leads?', a: 'Not if the capture uses LeadSquared’s Lead.Capture API with the duplicate behaviour you choose.' },
      { q: 'Which industries use this most?', a: 'It suits teams that receive many enquiries and need a quick first call, such as admission enquiries in education, site visit booking in real estate and loan enquiries in lending.' },
    ],
    related: [
      { label: 'AI automation for education', href: '/industries/education' },
      { label: 'AI calling for real estate', href: '/industries/real-estate' },
      { label: 'AI voice agent development', href: '/services/ai-voice-agent-development' },
    ],
  },
  {
    slug: 'indiamart', wave: 3, name: 'IndiaMART', vendor: 'IndiaMART', vendorUrl: 'https://seller.indiamart.com',
    blurb: 'Get buyer enquiries into your CRM and qualify them by call or WhatsApp.',
    title: 'IndiaMART Lead Integration: Call and Qualify Buyer Enquiries Automatically',
    h1: 'IndiaMART lead integration',
    keyword: 'indiamart lead integration',
    description: 'Get IndiaMART buyer enquiries into your CRM and call or message them within minutes with an AI agent that asks quantity, location and timeline. How IndiaMART’s Lead Manager APIs work and what Aperture Studio builds.',
    answer: 'IndiaMART sends buyer enquiries from its Lead Manager through two APIs: a Push API that delivers leads in real time and a Pull API that your system polls with a key. An automation receives each enquiry, removes repeats, and has an AI agent call or message the buyer to qualify it before it reaches your sales team.',
    how: [
      'IndiaMART’s Push API sends each lead to your system as it arrives, which IndiaMART describes as real time.',
      'The Pull API uses a key generated in Lead Manager. IndiaMART’s help pages say the key expires if it is not used for 7 days, and integrators note pulled leads can arrive up to 5 minutes late.',
      'IndiaMART’s Zoho plugin page says its Pull API plugin is being phased out, so new builds should use the Push API where your account has it.',
    ],
    builds: [
      { t: 'Enquiries into your CRM', d: 'Each IndiaMART enquiry is created in your CRM or sheet with the product, buyer details and message, and repeat enquiries from the same buyer are merged.' },
      { t: 'Qualification call or WhatsApp', d: 'An AI agent contacts the buyer within minutes and asks quantity, delivery location, timeline and whether they are a business or individual buyer.' },
      { t: 'Routing', d: 'Qualified enquiries go to the right salesperson by product or region. Small or unclear enquiries get an automated reply instead of a sales call.' },
      { t: 'Follow-up', d: 'Buyers who asked for a quotation are reminded after it is sent.' },
    ],
    limits: [
      'IndiaMART notes the API does not return GST or user trust details, so the qualification call is where you confirm the buyer.',
      'Ask IndiaMART which API and key version your seller account has before the build starts.',
    ],
    sources: [
      { label: 'IndiaMART help: Lead Manager Push API', url: 'https://help.indiamart.com/knowledge-base/integration-of-indiamarts-lead-manager-crm-push-api-with-third-party-crms-real-time-push-of-leads' },
      { label: 'IndiaMART help: Lead Manager Pull API', url: 'https://help.indiamart.com/knowledge-base/lms-crm-integration-v2' },
      { label: 'IndiaMART plugin for Zoho CRM', url: 'https://marketplace.zoho.com/app/crm/indiamart-official-plugin-for-zoho-crm' },
    ],
    faqs: [
      { q: 'How do I get IndiaMART leads into my CRM automatically?', a: 'Use IndiaMART’s Lead Manager Push API, or the Pull API with a key from Lead Manager. Aperture Studio sets up the connection and the CRM records.' },
      { q: 'Why did my IndiaMART API key stop working?', a: 'IndiaMART’s help pages say a Pull API key expires if it is not used for 7 days, and a regenerated key must be updated in every connected system.' },
      { q: 'Can an AI call IndiaMART buyers?', a: 'Yes. Buyers who send an enquiry can be called or messaged within minutes to confirm their requirement before a salesperson follows up.' },
    ],
    related: [
      { label: 'AI calling software', href: '/services/ai-calling-software' },
      { label: 'n8n automation services', href: '/services/n8n-automation-services' },
      { label: 'Zoho CRM integration', href: '/integrations/zoho-crm' },
    ],
  },
  {
    slug: 'exotel', wave: 3, name: 'Exotel', vendor: 'Exotel', vendorUrl: 'https://exotel.com',
    blurb: 'Add an AI voice agent to the Exotel numbers and call flows you already use.',
    title: 'Exotel Integration for AI Voice Agents: Keep Your Numbers, Add AI',
    h1: 'Exotel integration for AI voice agents',
    keyword: 'exotel ai voice agent integration',
    description: 'Add an AI voice agent to the Exotel numbers and call flows you already use. How Exotel’s Passthru applet, Connect API and AgentStream work with a custom voice agent, and what Aperture Studio builds.',
    answer: 'You can keep your Exotel numbers and add an AI voice agent to them. Exotel’s call flows can send call details to your system with the Passthru applet, its Connect API places outbound calls into a flow, and AgentStream connects call audio to a voice bot that you run.',
    how: [
      'The Passthru applet sends an HTTP request with call details to your URL when a call reaches it. In sync mode your response picks one of two branches; in async mode the details are sent without changing the flow.',
      'The Connect API places a call to a number and connects it to a call flow, which is how outbound AI calls start.',
      'AgentStream streams the caller’s audio to your endpoint and plays back the audio your bot returns. Exotel relays the media only, so speech recognition, the language model and the voice come from your own stack. Exotel documents that the feature must be enabled on your account.',
      'Pipecat, the open-source framework Aperture Studio builds voice agents on, includes an Exotel serializer for this connection.',
    ],
    builds: [
      { t: 'AI on your existing numbers', d: 'Inbound calls on your Exotel numbers are answered by an AI agent, which transfers to a person when needed.' },
      { t: 'Routing with CRM lookup', d: 'Passthru checks the caller against your CRM, so known customers go straight to their account manager and new callers to the AI agent.' },
      { t: 'Outbound AI campaigns', d: 'Lists from your CRM are called through Exotel with the Connect API and the agent’s script.' },
      { t: 'Every call logged', d: 'Call outcomes and summaries are written to your CRM after each call.' },
    ],
    limits: [
      'AgentStream must be enabled on your Exotel account, and Exotel’s docs mark parts of it as beta.',
      'Exotel ends the session if the bot does not respond within its documented timeout, so the agent’s hosting needs to be close and reliable.',
    ],
    sources: [
      { label: 'Exotel developer docs: Passthru applet', url: 'https://developer.exotel.com/docs/app-bazaar/passthru-applet-guide' },
      { label: 'Exotel developer docs: connect a number to a call flow', url: 'https://developer.exotel.com/docs/voice-v1/api-reference/connect-to-flow' },
      { label: 'Exotel AgentStream: voicebot applet', url: 'https://docs.exotel.com/exotel-agentstream/voicebot-applet' },
      { label: 'Exotel AgentStream: advanced', url: 'https://docs.exotel.com/exotel-agentstream/advanced' },
    ],
    faqs: [
      { q: 'Can I add an AI voice agent without leaving Exotel?', a: 'Yes. Your numbers and call flows stay on Exotel, and the AI agent connects through AgentStream and the Passthru applet.' },
      { q: 'Does Exotel provide the AI?', a: 'For AgentStream, Exotel documents that it relays audio only. Speech recognition, the language model and the voice come from the bot you connect, which is what Aperture Studio builds.' },
      { q: 'Should I switch from Exotel to an AI calling platform instead?', a: 'Not necessarily. If your numbers, flows and reporting already run on Exotel, adding a custom agent is often less disruptive. Aperture Studio’s guide to Exotel and Knowlarity alternatives covers when switching makes sense.' },
    ],
    related: [
      { label: 'Exotel and Knowlarity alternatives for AI calling', href: '/guides/exotel-knowlarity-alternatives-ai-calling' },
      { label: 'AI voice agent development', href: '/services/ai-voice-agent-development' },
      { label: 'Voice AI companies in India', href: '/tools/voice-ai-companies-india' },
    ],
  },
  {
    slug: 'shopify', wave: 3, name: 'Shopify', vendor: 'Shopify', vendorUrl: 'https://www.shopify.com',
    blurb: 'COD confirmation, order updates and order questions from Shopify events.',
    title: 'Shopify Integration for WhatsApp and AI Calling: COD Confirmation and Order Updates',
    h1: 'Shopify integration for WhatsApp and AI calling',
    keyword: 'shopify whatsapp cod confirmation',
    description: 'Use Shopify order webhooks to confirm cash-on-delivery orders, send order updates on WhatsApp and answer order questions with an AI assistant. How it works and what Aperture Studio builds for Indian D2C brands.',
    answer: 'Shopify sends a webhook to your system when an order is created or changes. An automation uses that event to confirm cash-on-delivery orders on WhatsApp or by phone, send order updates, and let an AI assistant answer order questions from live store data.',
    how: [
      'Shopify webhooks can be created in the admin under Settings, Notifications, Webhooks, or through the Admin API, for topics such as orders/create.',
      'Each delivery includes headers such as X-Shopify-Topic and X-Shopify-Hmac-Sha256, which the receiving service uses to check the request really came from Shopify.',
      'The Admin API is used to read order details and to update orders, for example tagging an order as confirmed or cancelling it.',
    ],
    builds: [
      { t: 'COD confirmation', d: 'New cash-on-delivery orders get a WhatsApp confirmation with buttons, followed by a short call if there is no reply, and the order is tagged with the answer.' },
      { t: 'Order updates', d: 'Customers get shipping and delivery updates on WhatsApp as utility messages.' },
      { t: 'Order questions answered', d: 'An assistant on WhatsApp or your site answers “where is my order” from Shopify and courier data.' },
      { t: 'Returns and exchanges', d: 'Requests are collected with photos and reasons and created for your team to approve.' },
    ],
    limits: [
      'Webhooks created in the Shopify admin do not appear in the API, so manage them in one place.',
      'Order updates and cart reminders are different WhatsApp message categories with different charges.',
    ],
    sources: [
      { label: 'Shopify Help Center: creating webhooks', url: 'https://help.shopify.com/en/manual/orders/notifications/webhooks' },
      { label: 'Shopify developer docs: webhooks', url: 'https://shopify.dev/docs/api/webhooks/latest' },
    ],
    faqs: [
      { q: 'How do I confirm COD orders on Shopify automatically?', a: 'A Shopify orders/create webhook starts a WhatsApp confirmation for cash-on-delivery orders, with a call as a fallback, and the answer is saved on the order.' },
      { q: 'Do I need a Shopify app for this?', a: 'Not necessarily. Webhooks and the Admin API can be used by a private integration built for your store.' },
      { q: 'What does it cost to send the WhatsApp messages?', a: 'Meta charges by message category. The WhatsApp API cost calculator shows the charge for your order volume.' },
    ],
    related: [
      { label: 'AI automation for e-commerce and D2C brands', href: '/industries/ecommerce-d2c' },
      { label: 'WhatsApp API cost calculator', href: '/tools/whatsapp-api-cost-calculator' },
      { label: 'WhatsApp chatbot development', href: '/services/whatsapp-chatbot-development' },
    ],
  },
  {
    slug: 'whatsapp-business-platform', wave: 3, name: 'WhatsApp Business Platform', vendor: 'Meta', vendorUrl: 'https://business.whatsapp.com',
    blurb: 'Chatbots, booking and order updates, and handover to your team.',
    title: 'WhatsApp Business API Integration: Chatbots, Order Updates and CRM Sync',
    h1: 'WhatsApp Business Platform integration',
    keyword: 'whatsapp business api integration india',
    description: 'Connect the WhatsApp Business Platform (the WhatsApp API) to your CRM, store or booking system: chatbots that qualify leads, order and appointment updates, and handover to your team. How it works and what Aperture Studio builds.',
    answer: 'The WhatsApp Business Platform, often called the WhatsApp API, lets a business send and receive WhatsApp messages from its own systems. Incoming messages arrive by webhook, replies within 24 hours of the customer’s last message can be free-form, and messages outside that window must use a template Meta has approved. Meta charges per message by category.',
    how: [
      'Messages customers send reach your system through a webhook, where an assistant or your team replies.',
      'Within 24 hours of the customer’s last message, the business can reply freely. To start a conversation or message after that window, it must use a pre-approved template.',
      'Templates are categorised as marketing, utility or authentication, and each category has its own charge in India. Replies to customers are service messages.',
    ],
    builds: [
      { t: 'Lead qualification bot', d: 'Enquiries from ads, your website or a QR code are answered on WhatsApp, qualified and passed to sales with the answers.' },
      { t: 'Bookings and reminders', d: 'Appointments, site visits and classes are booked in the chat and reminded with utility templates.' },
      { t: 'Order and payment updates', d: 'Confirmations, delivery updates and payment reminders go out from your store or billing system.' },
      { t: 'Handover to your team', d: 'Conversations the assistant should not handle move to a person in a shared inbox, with the history attached.' },
    ],
    limits: [
      'Keep marketing and utility templates separate. Meta can recategorise a template, which changes its charge.',
      'Platform providers add their own plan fees and sometimes their own per-message rates on top of Meta’s.',
    ],
    sources: [
      { label: 'Meta: WhatsApp Business Platform pricing for India', url: 'https://whatsappbusiness.com/products/platform-pricing/?country=India&currency=Indian+Rupee+%28INR%29&category=Service' },
      { label: 'Meta for Developers: WhatsApp pricing and customer service windows', url: 'https://developers.facebook.com/docs/whatsapp/pricing' },
    ],
    faqs: [
      { q: 'What is the difference between the WhatsApp Business app and the WhatsApp API?', a: 'The app is used by hand on a phone. The Business Platform, or API, connects WhatsApp to your own systems so messages can be automated, sent from your CRM and handled by several people.' },
      { q: 'Do I need a platform like WATI or AiSensy?', a: 'No. They are one way to get access. A custom build can connect to Meta’s platform directly, which avoids a monthly plan fee but needs hosting and setup.' },
      { q: 'Has Aperture Studio built WhatsApp automation?', a: 'Yes. LiveDelite Interiors’ AI system answers WhatsApp alongside Instagram and calls, and InterioArty’s website assistant hands qualified leads to the team on WhatsApp.' },
    ],
    related: [
      { label: 'WhatsApp chatbot development', href: '/services/whatsapp-chatbot-development' },
      { label: 'WhatsApp API cost calculator', href: '/tools/whatsapp-api-cost-calculator' },
      { label: 'WhatsApp chatbot cost in India', href: '/guides/whatsapp-chatbot-cost-india' },
    ],
  },
];

export const integrationBySlug = (slug: string) => INTEGRATIONS.find((i) => i.slug === slug);
