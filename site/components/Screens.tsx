'use client';

import { useEffect, useState } from 'react';
import Trio from '@/components/Trio';
import { screen } from '@/lib/shots';
import type { Lang, Text } from '@/lib/text';
import { welcomeClosed } from '@/lib/welcome';

// In the order an owner meets them, from signing in to the report. `all` is the picture of three devices together.
// The narrow tablet and phone frames are too small for it, so only the desktop tab starts with it.
const single = ['login', 'dash', 'rooms', 'tenants', 'bills', 'rev', 'cal', 'report'] as const;
const screensFor = (device: Device) => (device === 'desktop' ? (['all', ...single] as const) : single);

// Pictures of the same screens on each device. `spread` is how far the neighbours stand to the side, in % of the width.
const devices = {
  desktop: { dir: '', type: 'jpg', width: 1600, height: 1000, spread: 30, icon: 'M2.5 3.5h13v9h-13zM6.5 15.5h5M9 12.5v3' },
  tablet: { dir: 'tablet/', type: 'webp', width: 1025, height: 1475, spread: 62, icon: 'M4 2h10v14H4zM8.25 13.5h1.5' },
  phone: { dir: 'phone/', type: 'webp', width: 585, height: 1266, spread: 84, icon: 'M5.5 1.5h7v15h-7zM8.25 14h1.5' },
} as const;
type Device = keyof typeof devices;
const deviceNames = Object.keys(devices) as Device[];

function pose(offset: number, spread: number, alone = false) {
  const far = Math.abs(offset);
  const side = Math.sign(offset);
  return {
    zIndex: 10 - far,
    opacity: far === 0 ? 1 : far === 1 && !alone ? 0.6 : 0,
    transform: `translateX(${side * (far > 1 ? spread * 1.45 : spread * far)}%) translateZ(${-420 * far}px) rotateY(${-side * 16}deg)`,
  };
}

const Icon = ({ d }: { d: string }) => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d={d} /></svg>
);

export default function Screens({ lang, names, devices: labels, play }: { lang: Lang; names: Text['screens']; devices: Text['devices']; play: Text['play'] }) {
  const [{ at, dir }, setPlace] = useState({ at: 0, dir: 1 });
  const [playing, setPlaying] = useState(true);
  const [device, setDevice] = useState<Device>('desktop');
  const screens = screensFor(device);
  const last = screens.length - 1;
  // The three devices have gaps between them, so nothing stands behind them.
  const alone = screens[at] === 'all';
  const { dir: folder, type, width, height, spread } = devices[device];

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
    const move = () => {
      if (document.hidden || document.querySelector('.welcome')) return;
      setPlace((p) => {
        const turn = p.at + p.dir > last || p.at + p.dir < 0;
        const next = turn ? -p.dir : p.dir;
        return { at: p.at + next, dir: next };
      });
    };
    let timer = setInterval(move, 2800);
    // The first picture gets its full time after the welcome.
    const restart = () => { clearInterval(timer); timer = setInterval(move, 2800); };
    window.addEventListener(welcomeClosed, restart);
    return () => { clearInterval(timer); window.removeEventListener(welcomeClosed, restart); };
  }, [playing, last]);

  // Another device keeps the same screen on show.
  const choose = (next: Device) => {
    const shift = screensFor(next).length - screens.length;
    setDevice(next);
    setPlace((p) => ({ ...p, at: Math.max(0, p.at + shift) }));
  };

  // Pressing an arrow also stops the pictures from moving by themselves.
  const go = (step: number) => {
    setPlaying(false);
    setPlace((p) => ({ at: Math.min(last, Math.max(0, p.at + step)), dir: step }));
  };

  return (
    <div role="group" aria-roledescription="carousel" aria-label={play.screens}>
      <div className="devices" role="group" aria-label={play.device} data-at={deviceNames.indexOf(device)}>
        {deviceNames.map((d) => (
          <button key={d} type="button" aria-pressed={d === device} onClick={() => choose(d)}>
            <Icon d={devices[d].icon} />{labels[d]}
          </button>
        ))}
      </div>
      <div key={device} className={`stage ${device}`}>
        {screens.map((s, i) => (s === 'all'
          ? <span key={s} className="slide" aria-hidden={i !== at} style={pose(i - at, spread, alone)}><Trio lang={lang} alt={names[s][1]} /></span>
          : <img key={s} src={screen(lang, `${folder}${s}.${type}`)} alt={names[s][1]} width={width} height={height} aria-hidden={i !== at} style={pose(i - at, spread, alone)} />
        ))}
      </div>
      <div className="controls">
        <button type="button" aria-label={play.previous} disabled={at === 0} onClick={() => go(-1)}><Icon d="M11 3.5 5.5 9l5.5 5.5" /></button>
        <span aria-live={playing ? 'off' : 'polite'}>{names[screens[at]][0]}</span>
        <button type="button" aria-label={play.next} disabled={at === last} onClick={() => go(1)}><Icon d="M7 3.5 12.5 9 7 14.5" /></button>
      </div>
    </div>
  );
}
