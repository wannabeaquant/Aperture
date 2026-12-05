// Rollout control for the resource pages (tools, directory, industries, integrations).
// Each page has a wave. Pages in a wave above LIVE_WAVE are not built, linked, listed in the sitemap or the nav.
// All waves have been live since 6 Dec 2026. New pages go in wave 1 so they publish with the next deploy.
// Wave 1: tools and directories. Wave 2: industries. Wave 3: integrations.
export const LIVE_WAVE = 3;
export const RELEASED: Record<number, string> = { 1: '2026-12-06', 2: '2026-12-06', 3: '2026-12-06' };
export const isLive = (x: { wave: number }) => x.wave <= LIVE_WAVE;
/** Release date of a page's wave; a wave raised without a RELEASED entry falls back to the latest recorded date. */
export const releasedOn = (x: { wave: number }) => RELEASED[x.wave] || Object.values(RELEASED).sort().at(-1)!;
