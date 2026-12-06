'use client';
import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

const Palette = dynamic(() => import('@/components/Palette'), { ssr: false });
const Concierge = dynamic(() => import('@/components/Concierge'), { ssr: false });
const Cursor = dynamic(() => import('@/components/Cursor'), { ssr: false });

/**
 * Chat, command palette and the custom cursor are not needed to read the page, so they load once the browser is idle or
 * on the first interaction. A chat request made before they load is replayed when the chat mounts.
 */
export default function Deferred() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    let wantChat = false;
    const go = () => setOn(true);
    const early = () => {
      if (on) return;
      wantChat = true; go();
      // The chat registers its listener just after it mounts: ask again once it has.
      window.setTimeout(() => { if (wantChat) window.dispatchEvent(new Event('aperture:chat')); }, 600);
    };
    window.addEventListener('aperture:chat', early, { once: true });
    if (new URLSearchParams(window.location.search).get('chat') === '1') go();
    const idle = (window as unknown as { requestIdleCallback?: (f: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    const t = idle ? idle(go, { timeout: 2500 }) : window.setTimeout(go, 1500);
    const evs = ['pointerdown', 'keydown', 'touchstart', 'mousemove'] as const;
    evs.forEach((e) => window.addEventListener(e, go, { once: true, passive: true }));
    return () => { window.removeEventListener('aperture:chat', early); evs.forEach((e) => window.removeEventListener(e, go)); if (!idle) clearTimeout(t); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return on ? <><Cursor /><Palette /><Concierge /></> : null;
}
