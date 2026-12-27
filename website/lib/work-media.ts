/** Real snippets of our work (call clips, screens, short recordings) and the pages that show them.
 *
 *  What may be added without asking: our own products, demos and test calls, with sample data or test voices.
 *  What needs a written yes first: a real person's voice (a cloned one too), a client's private data or screens,
 *  and any client or prospect who is not already named on this site.
 *  Say in `note` what the reader is looking at, including "demo" or "sample data" when it is. */
export type WorkMedia = {
  id: string; kind: 'audio' | 'video' | 'image'; src: string; poster?: string; size?: [w: number, h: number];
  tag: string; title: string; what: string; note: string; lines?: [who: string, text: string][];
};
const DEMO_CALL = 'Demo call. Both voices are AI, and the customer is a test voice.';

export const workMedia: WorkMedia[] = [
  {
    id: 'call-salary', kind: 'audio', src: '/audio/ai-calling-agent-hinglish-salary-issue.mp3', tag: 'Hinglish call, 16 seconds', title: 'A complaint comes up mid-call',
    what: 'The customer mentions a late salary. The agent says it will note it separately for the team, then carries on with the next question.', note: DEMO_CALL,
    lines: [
      ['Agent', 'Theek hai. Kya client waade ke hisaab se kaam aur salary de rahe hain?'],
      ['Customer', 'Thoda issue hai, pichle mahine ki salary das din late mili.'],
      ['Agent', 'Yeh zaroori baat hai. Main ise team ke liye alag se note kar rahi hoon. Kya aap apni job mein safe feel karti hain?'],
      ['Customer', 'Haan, bilkul safe hoon.'],
    ],
  },
  {
    id: 'call-confidential', kind: 'audio', src: '/audio/ai-calling-agent-hinglish-confidential.mp3', tag: 'Hinglish call, 14 seconds', title: 'The customer asks a question back',
    what: 'Instead of answering, the customer asks who will be told. The agent answers that first, then returns to the question.', note: DEMO_CALL,
    lines: [
      ['Agent', 'Achha. Ab aapke client ke baare mein. Unka behaviour aapke saath kaisa hai?'],
      ['Customer', 'Yeh baat madam ko toh nahi bataoge na?'],
      ['Agent', 'Nahi, aapke jawab confidential rahenge. Toh ek se paanch mein, unke behaviour ko kitna dengi?'],
      ['Customer', 'Accha, toh chaar.'],
    ],
  },
  {
    id: 'whatsapp-real-estate', kind: 'video', src: '/work-media/whatsapp-real-estate-follow-up-demo.mp4', poster: '/work-media/whatsapp-real-estate-follow-up-demo.webp', size: [400, 800],
    tag: 'WhatsApp, 10 seconds', title: 'A property enquiry gets a reply on WhatsApp',
    what: 'A buyer fills an ad form at 9:42 pm. The assistant replies in Hinglish, asks which home they want and whether they need a loan, and adds each answer to the lead record.', note: 'Our own demo, with a sample developer and buyer.',
  },
  {
    id: 'agent-workspace', kind: 'image', src: '/work-media/calling-platform-agent-workspace.webp', size: [960, 540],
    tag: 'Calling platform screen', title: 'What a caller’s screen shows',
    what: 'The call transcript by speaker, the steps the caller must cover, and a suggested next action beside the queue of waiting calls and chats.', note: 'Our calling platform, with demo data.',
  },
];

/** First match wins. Two at most, and only where they fit the page: a page with no good match shows nothing. */
const SETS: [RegExp, string[]][] = [
  [/n8n/, []],
  [/crm|call-center|call-qa|bpo|udyog/, ['agent-workspace', 'call-salary']],
  [/calling|voice|receptionist|bolna|ringg|tabbly|edesy|gnani|exotel|microfinance|lending|loan/, ['call-salary', 'call-confidential']],
  [/whatsapp|wati|aisensy|interakt|chatbot|yellow|haptik|real-estate/, ['whatsapp-real-estate']],
  [/interior|d2c/, []],
  [/agent|agenc|company|automation|golf-course/, ['whatsapp-real-estate', 'call-salary']],
];
export function mediaFor(slug: string): WorkMedia[] {
  const ids = SETS.find(([re]) => re.test(slug))?.[1] || [];
  return ids.map((id) => workMedia.find((m) => m.id === id)!);
}
export const mediaHeading = (items: WorkMedia[]) => (items.every((m) => m.kind === 'audio') ? 'Hear our AI calling agent' : 'Examples of our work');

/** The same snippets as text, for the Markdown copies of the pages. */
export function mediaMarkdown(slug: string, abs: (p: string) => string): string[] {
  const items = mediaFor(slug);
  if (!items.length) return [];
  return [`## ${mediaHeading(items)}`, '', ...items.flatMap((m) => [`### ${m.title}`, '', `${m.what} (${m.note})`, '', `${m.tag}: ${abs(m.src)}`, '', ...(m.lines || []).flatMap(([who, t]) => [`${who}: ${t}`, ''])])];
}
