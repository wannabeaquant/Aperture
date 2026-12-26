// Published prices used by the calculators. Every number here also appears, with the same source, in the cost guides
// (lib/guides/guides-more.ts). Change both together, and only after rechecking the source page.

export type VoiceRate = { id: string; name: string; plan: string; inr: number; note: string; source: string };

export const VOICE_CHECKED = 'December 2026';
export const VOICE_RATES: VoiceRate[] = [
  { id: 'sarvam-payg', name: 'Sarvam AI', plan: 'Pay as you go', inr: 3.5, note: 'Excludes GST. Telephony extra: ₹0.20 per 30-second pulse and ₹59 per number per 30 days.', source: 'https://www.sarvam.ai/products/voice-agents/pricing' },
  { id: 'sarvam-business', name: 'Sarvam AI', plan: 'Business', inr: 3.0, note: 'Excludes GST. Telephony extra, as above.', source: 'https://www.sarvam.ai/products/voice-agents/pricing' },
  { id: 'tabbly', name: 'Tabbly', plan: 'Pay per minute', inr: 4.6, note: 'Published as $0.05 a minute, converted at ₹92 to the dollar. No monthly minimum. $0.04 for enterprise volumes.', source: 'https://www.tabbly.io/pricing' },
  { id: 'edesy', name: 'Edesy', plan: 'Starting rate', inr: 4, note: 'Published as “from ₹4 a minute”.', source: 'https://edesy.in/ai-sales-agent' },
  { id: 'bolna', name: 'Bolna', plan: 'Pay as you go, Value models', inr: 3.68, note: 'Published as from ₹3.68 (4¢) a minute. Its FAQ says telephony and a platform fee are added per minute.', source: 'https://www.bolna.ai/pricing' },
  { id: 'bolna-standard', name: 'Bolna', plan: 'Pay as you go, Standard models', inr: 5.52, note: 'Published as ₹5.52 (6¢) a minute. Pilots from ₹3.83, enterprise as low as ₹1.5.', source: 'https://www.bolna.ai/pricing' },
  { id: 'ringg', name: 'Ringg AI', plan: 'India rate', inr: 6, note: 'One flat fee per connected minute.', source: 'https://www.ringg.ai/pricing' },
];

export const WA_CHECKED = '1 December 2026';
export const WA_SOURCE = 'https://whatsappbusiness.com/products/platform-pricing/?country=India&currency=Indian+Rupee+%28INR%29&category=Service';
/** Meta's per-message rates for India, in rupees. */
export const WA_RATES = { marketing: 0.8631, utility: 0.115, authentication: 0.115, service: 0.115 };
/** Free service messages per business number per month, as stated in the WhatsApp cost guide. */
export const WA_FREE_SERVICE = 1000;

export const GST = 0.18;

export const inr = (n: number, digits = 0) =>
  `₹${n.toLocaleString('en-IN', { minimumFractionDigits: digits, maximumFractionDigits: digits })}`;
