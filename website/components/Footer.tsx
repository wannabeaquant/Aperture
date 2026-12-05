import Link from 'next/link';
import Arr from '@/components/Arr';
import Fit from './Fit';
import Tape from './Tape';
import { founders, stack } from '@/lib/data';
import { landings } from '@/lib/landing';
import { CITIES, isLocation } from '@/lib/locations';
import { guideBySlug, canonical } from '@/lib/guides';
import { ADDRESS_LINE, BOOKING_URL, CONTACT_EMAIL } from '@/lib/site';

const FOOT_GUIDES = ['best-ai-automation-agencies-india', 'best-n8n-agencies-india', 'best-ai-agent-development-companies-india', 'best-ai-voice-agents-india', 'ai-voice-agent-cost-india'];

export default function Footer() {
  return (
    <footer className="foot">
      <div style={{ background: 'var(--w)' }}><Tape rev /></div>
      <div style={{ padding: '72px var(--pad) 28px' }}>
        <Fit className="big" max={170} lines={['"BRING US THE', 'MESSY BIT"']} now />
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '32px 80px', marginTop: 56 }}>
          {founders.map((f) => (
            <div key={f.name}>
              <p className="mono" style={{ opacity: 0.55, marginBottom: 8 }}>{f.name}</p>
              <a className="sm" style={{ textTransform: 'none', letterSpacing: '-.01em', borderBottom: '2px solid var(--or)', display: 'inline-block' }} href={`tel:+${f.phone}`}>{f.phoneShow}</a>
              <div className="mono" style={{ display: 'flex', gap: 18, marginTop: 12 }}>
                <a href={`https://wa.me/${f.phone}`} target="_blank" rel="noreferrer">WHATSAPP <Arr d="ne" /></a>
                <a href={`mailto:${f.email}`}>EMAIL <Arr d="ne" /></a>
              </div>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20, marginTop: 72, paddingTop: 20, borderTop: '2px solid rgba(255,255,255,.2)' }}>
          <span className="brand"><span className="markimg" style={{ width: 24, height: 24 }} />Aperture Studio</span>
          <nav className="mono" style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}><Link href="/work">Work</Link><Link href="/services">Services</Link><Link href="/locations">Locations</Link><Link href="/guides">Guides</Link><Link href="/studio">Studio</Link><Link href="/contact">Contact</Link><Link href="/project-data">Project data</Link><Link href="/privacy">Privacy</Link></nav>
          <span className="mono" style={{ opacity: 0.55 }}>aperturecm.in</span>
        </div>
        <div className="foot-cols">
          <div>
            <p className="mono foot-h">Contact</p>
            <p>Aperture Studio · {ADDRESS_LINE}</p>
            <p><a href="tel:+919990052074">+91 99900 52074</a> · <a href="tel:+919368322072">+91 93683 22072</a></p>
            <p><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
            <p><a href={BOOKING_URL} target="_blank" rel="noreferrer">Book a call <Arr d="ne" /></a></p>
          </div>
          <nav aria-label="Services">
            <p className="mono foot-h">Services</p>
            <ul>{landings.filter((l) => !isLocation(l)).map((l) => <li key={l.slug}><Link href={`/services/${l.slug}`}>{l.title}</Link></li>)}</ul>
          </nav>
          <nav aria-label="Locations">
            <p className="mono foot-h">Locations</p>
            <ul>{CITIES.map((c) => <li key={c.slug}><Link href={`/services/${c.slug}`}>{c.label}</Link></li>)}<li><Link href="/locations">All locations</Link></li></ul>
          </nav>
          <nav aria-label="Buyer guides">
            <p className="mono foot-h">Guides</p>
            <ul>
              {FOOT_GUIDES.map((slug) => guideBySlug(slug)).filter((g) => g !== undefined).map((g) => <li key={g.slug}><a href={canonical(g)}>{g.h1}</a></li>)}
              <li><Link href="/guides">All guides</Link></li>
            </ul>
          </nav>
          <div>
            <p className="mono foot-h">Studio</p>
            <p>Founded 2025 by Atharva Singh and Sanidhya Shishodia · Team of 2</p>
            <p>Built with {stack.join(' · ')}</p>
            <p>Reviews and profiles: <a href="https://clutch.co/profile/aperture-studios-0" target="_blank" rel="noreferrer">Clutch</a> · <a href="https://www.goodfirms.co/company/aperture" target="_blank" rel="noreferrer">GoodFirms</a> · <a href="https://www.designrush.com/agency/profile/aperture" target="_blank" rel="noreferrer">DesignRush</a> · <a href="https://www.youtube.com/@aperturecm" target="_blank" rel="noreferrer">YouTube</a> · <a href="https://www.linkedin.com/company/aprtr-ai/" target="_blank" rel="noreferrer">LinkedIn</a></p>
            <p>{`© ${new Date().getFullYear()} Aperture Studio`}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
