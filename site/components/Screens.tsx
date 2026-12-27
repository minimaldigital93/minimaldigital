'use client';

import { useEffect, useState } from 'react';

// In the order an owner meets them, from signing in to the report.
const screens = [
  { name: 'Sign in', src: '/screens/login.jpg', alt: 'AMS sign-in page with the Phnom Penh skyline' },
  { name: 'Dashboard', src: '/screens/dash.jpg', alt: 'AMS dashboard with who has paid, income, expense and profit' },
  { name: 'Rooms', src: '/screens/rooms.jpg', alt: 'AMS floors and rooms, showing which rooms are free' },
  { name: 'Tenants', src: '/screens/tenants.jpg', alt: 'AMS tenant list grouped by floor' },
  { name: 'Payments', src: '/screens/bills.jpg', alt: 'AMS billing and payments for each tenant this month' },
  { name: 'Income', src: '/screens/rev.jpg', alt: 'AMS income and expense breakdown for the month' },
  { name: 'Calendar', src: '/screens/cal.jpg', alt: 'AMS calendar showing money in and out by day' },
  { name: 'Reports', src: '/screens/report.jpg', alt: 'AMS financial report for the year' },
];
const last = screens.length - 1;

function pose(offset: number) {
  const far = Math.abs(offset);
  const side = Math.sign(offset);
  return {
    zIndex: 10 - far,
    opacity: far === 0 ? 1 : far === 1 ? 0.6 : 0,
    transform: `translateX(${side * (far > 1 ? 44 : 30 * far)}%) translateZ(${-420 * far}px) rotateY(${-side * 16}deg)`,
  };
}

const Icon = ({ d }: { d: string }) => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d={d} /></svg>
);

export default function Screens() {
  const [{ at, dir }, setPlace] = useState({ at: 0, dir: 1 });
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => { if (still.matches) setPlaying(false); };
    sync();
    still.addEventListener('change', sync);
    return () => still.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!playing) return;
    // Walks to the last screen, then back again.
    const timer = setInterval(() => {
      if (document.hidden) return;
      setPlace((p) => {
        const turn = p.at + p.dir > last || p.at + p.dir < 0;
        const next = turn ? -p.dir : p.dir;
        return { at: p.at + next, dir: next };
      });
    }, 2800);
    return () => clearInterval(timer);
  }, [playing]);

  const go = (step: number) => {
    setPlaying(false);
    setPlace((p) => ({ at: Math.min(last, Math.max(0, p.at + step)), dir: step }));
  };

  return (
    <div role="group" aria-roledescription="carousel" aria-label="AMS screens">
      <div className="stage">
        {screens.map((s, i) => (
          <img key={s.src} src={s.src} alt={s.alt} width={1600} height={1000} aria-hidden={i !== at} style={pose(i - at)} />
        ))}
      </div>
      <div className="controls">
        <button type="button" aria-label="Previous screen" disabled={at === 0} onClick={() => go(-1)}><Icon d="M11 3.5 5.5 9l5.5 5.5" /></button>
        <span aria-live={playing ? 'off' : 'polite'}>{screens[at].name}</span>
        <button type="button" aria-label="Next screen" disabled={at === last} onClick={() => go(1)}><Icon d="M7 3.5 12.5 9 7 14.5" /></button>
        <button type="button" className="play" aria-label={playing ? 'Pause' : 'Play'} onClick={() => setPlaying(!playing)}>
          <Icon d={playing ? 'M6 4v10M12 4v10' : 'M6 3.5v11L14 9z'} />
        </button>
      </div>
    </div>
  );
}
