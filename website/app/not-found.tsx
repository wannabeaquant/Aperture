import type { Metadata } from 'next';
import Cards from '@/components/Cards';

export const metadata: Metadata = { title: 'Page not found', robots: { index: false, follow: true } };

/** Served with a real 404 status. Offers the pages people most often look for, so a broken link still leads somewhere. */
export default function NotFound() {
  return (
    <>
      <header className="doc-hero">
        <h1 className="doc-h1">Page not found</h1>
        <p className="doc-sub">The address may have changed, or the page may have been removed. These are the places most visitors are looking for.</p>
      </header>
      <Cards cols={3} items={[
        { href: '/services', label: 'Services', title: 'What we build', blurb: 'AI calling, WhatsApp bots, automation and custom software.', go: 'See services' },
        { href: '/guides', label: 'Guides', title: 'Guides and comparisons', blurb: 'Company comparisons and costs for AI calling, WhatsApp and automation in India.', go: 'Read guides' },
        { href: '/tools', label: 'Free tools', title: 'Calculators and directories', blurb: 'Cost calculators and lists of providers, with sources.', go: 'Open tools' },
        { href: '/work', label: 'Work', title: 'Client work', blurb: 'Projects we have built and what each one does.', go: 'See work' },
        { href: '/locations', label: 'Locations', title: 'Where we work', blurb: 'Gurugram, Mumbai, Bangalore, Delhi and other areas.', go: 'See locations' },
        { href: '/contact', label: 'Contact', title: 'Talk to us', blurb: 'Tell us what you want built and a founder replies the same day.', go: 'Contact us' },
      ]} />
    </>
  );
}
