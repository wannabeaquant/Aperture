// First-touch source for this visit (referrer host + landing page) plus a random id for the browser tab, kept in
// session storage only (cleared when the tab closes). No cookies and nothing about who the visitor is.
export function firstTouch(): string {
  try {
    let v = sessionStorage.getItem('ap_src');
    if (!v || !JSON.parse(v).s) {
      let r = '';
      try { r = document.referrer ? new URL(document.referrer).host : ''; } catch { r = ''; }
      if (r === location.host) r = '';
      const s = Math.random().toString(36).slice(2, 12);
      v = JSON.stringify({ r: r.slice(0, 80), l: (location.pathname + location.search).slice(0, 120), s });
      sessionStorage.setItem('ap_src', v);
    }
    return v;
  } catch {
    return '';
  }
}

/** Sends one anonymous event: a page view, a site search, a calculator run. Text has contact details removed server-side. */
export function track(kind: 'view' | 'search' | 'tool', text = '', page = '') {
  try {
    if (!counted()) return;
    const body = JSON.stringify({ kind, text: text.slice(0, 300), page: (page || location.pathname).slice(0, 120), src: firstTouch() });
    navigator.sendBeacon('/api/event', new Blob([body], { type: 'application/json' }));
  } catch { /* ignore */ }
}

/** Our own visits are left out: open any page once with ?notrack=1 (and ?notrack=0 to undo). Local builds never count. */
export function counted(): boolean {
  const q = new URLSearchParams(location.search).get('notrack');
  if (q === '1') localStorage.setItem('ap_notrack', '1');
  if (q === '0') localStorage.removeItem('ap_notrack');
  return !localStorage.getItem('ap_notrack') && !/^(localhost|127\.|\[::1\])/.test(location.hostname);
}
