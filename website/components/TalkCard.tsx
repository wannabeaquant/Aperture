import Link from 'next/link';
import ChatButton from '@/components/ChatButton';
import { founders } from '@/lib/data';
import { BOOKING_URL } from '@/lib/site';

const title = (s: string) => s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()).split(' ')[0];

/** Side panel on reading pages: how to reach the founders, and three facts about the studio. */
export default function TalkCard({ topic }: { topic?: string }) {
  const msg = encodeURIComponent(`Hi Aperture Studio, I was reading ${topic ? `your page on ${topic}` : 'your website'}. I would like to talk about `);
  return (
    <>
      <div className="side-card">
        <p className="mono">Talk to Aperture Studio</p>
        <div>
          <a href={BOOKING_URL} target="_blank" rel="noreferrer" className="btn k">Book a 30-min call</a>
          <ChatButton className="btn">Describe your project</ChatButton>
          {founders.map((f) => (<a key={f.phone} className="wa" href={`https://wa.me/${f.phone}?text=${msg}`} target="_blank" rel="noreferrer">WhatsApp {title(f.name)}</a>))}
        </div>
      </div>
      <div className="side-card">
        <p className="mono">About the studio</p>
        <div>
          <ul>
            <li>Two founders in Gurugram, both on every project.</li>
            <li>More than 25 clients across six industries.</li>
            <li>Built one operating system with AI calling for <Link className="ulink" href="/work/calling-24o7">Calling 24o7</Link>, a 700-person BPO.</li>
          </ul>
        </div>
      </div>
    </>
  );
}
