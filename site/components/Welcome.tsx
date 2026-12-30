'use client';

import { useEffect, useRef, useState } from 'react';
import Trio from '@/components/Trio';
import type { Lang, Text } from '@/lib/text';
import { welcomeClosed, welcomeCookie } from '@/lib/welcome';

/**
 * Announces AMS over the home page for 3 seconds, once per visitor. The page leaves it out when the cookie is there.
 * The style sheet runs the 3 seconds, so it also ends without JavaScript. This part remembers the visit and handles skipping.
 */
export default function Welcome({ lang, lead, trioAlt, t }: { lang: Lang; lead: string; trioAlt: string; t: Text['welcome'] }) {
  // The browser's Back button can bring back a page that was made before the cookie was set.
  const [open, setOpen] = useState(() => typeof document === 'undefined' || !document.cookie.includes(`${welcomeCookie}=`));
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) {
      window.dispatchEvent(new Event(welcomeClosed));
      return;
    }
    document.cookie = `${welcomeCookie}=1; path=/; max-age=31536000; samesite=lax`;
    box.current?.focus({ preventScroll: true });
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    // In case the browser runs no animations.
    const timer = setTimeout(close, 3600);
    window.addEventListener('keydown', onKey);
    return () => { clearTimeout(timer); window.removeEventListener('keydown', onKey); };
  }, [open]);

  if (!open) return null;
  return (
    <div ref={box} className="welcome" role="dialog" aria-modal="true" aria-label={`${t.title}: AMS`} tabIndex={-1}
      onClick={() => setOpen(false)} onAnimationEnd={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
      <button type="button">{t.skip}</button>
      <p className="new">{t.title}</p>
      <p className="name">AMS</p>
      <p className="muted">{lead}</p>
      <Trio lang={lang} alt={trioAlt} />
      <i aria-hidden="true" />
    </div>
  );
}
