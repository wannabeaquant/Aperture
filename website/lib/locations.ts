// Cities we have pages for, and the area pages that belong to each. Used by the nav hub (/locations), breadcrumbs,
// the footer and the "Where we work" block on place pages. City and area pages keep their /services/<slug> address.
import { landings, type Landing } from './landing';

export type City = { slug: string; name: string; match: RegExp; label: string };

export const CITIES: City[] = [
  { slug: 'ai-automation-agency-gurugram', name: 'Gurugram', match: /Gurugram|Gurgaon/, label: 'AI automation agency and AI company in Gurgaon (Gurugram)' },
  { slug: 'ai-automation-agency-mumbai', name: 'Mumbai', match: /Mumbai/, label: 'AI automation agency in Mumbai' },
  { slug: 'ai-automation-agency-bangalore', name: 'Bengaluru', match: /Bengaluru|Bangalore/, label: 'AI automation agency in Bangalore' },
  { slug: 'ai-automation-agency-delhi', name: 'Delhi', match: /Delhi/, label: 'AI automation agency in Delhi' },
  { slug: 'ai-automation-company-noida', name: 'Noida', match: /Noida/, label: 'AI automation company in Noida' },
];

const isCity = (slug: string) => CITIES.some((c) => c.slug === slug);

/** Area pages for a city (not the city page itself). */
export const areasOf = (c: City): Landing[] =>
  landings.filter((l) => l.place && !isCity(l.slug) && c.match.test(l.place));

/** The city a place page belongs to, or the city itself for a city page. */
export const cityOf = (l: Landing): City | undefined =>
  CITIES.find((c) => c.slug === l.slug) || (l.place ? CITIES.find((c) => c.match.test(l.place!)) : undefined);

/** Service and place pages that are locations rather than services. */
export const isLocation = (l: Landing) => Boolean(l.place) || isCity(l.slug);
