import DATES from './page-dates.json';

/** The day a page's visible content last changed. One record feeds the sitemap, the structured data and the date readers see.
 *  Set a page's entry in page-dates.json whenever its words change, never for styling: a date that is not true gets ignored. */
export const changedOn = (path: string): string | undefined => (DATES as Record<string, string>)[path];
export const longDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
