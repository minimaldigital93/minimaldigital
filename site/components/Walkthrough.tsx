'use client';

import { useEffect, useRef, useState } from 'react';
import type { Step } from '@/lib/db';
import { shot } from '@/lib/shots';
import type { Text } from '@/lib/text';

// One recorded AMS screen. `at` is the control to point to: left, top, width, height, in % of the screen.
export type Scene = { step: number; img: string; at?: number[]; act?: string };

const HOLD: Record<string, number> = { click: 1900, type: 1900, look: 3200 };
const TRAVEL = 1000; // The pointer arrives before the click ring shows.

const scenesOf = (scenes: Scene[], step: number) => scenes.findIndex((s) => s.step === step);

// Moves in on the control without showing anything past the edge of the screen.
function camera(at: number[] | undefined, zoom: number) {
  if (!at) return 'translate(0, 0) scale(1)';
  const shift = (centre: number) => Math.min(0, Math.max(100 - 100 * zoom, 50 - centre * zoom));
  return `translate(${shift(at[0] + at[2] / 2)}%, ${shift(at[1] + at[3] / 2)}%) scale(${zoom})`;
}

export default function Walkthrough({ title, steps, scenes, t }: { title: string; steps: Step[]; scenes: Scene[]; t: Text['play'] }) {
  const [{ now, before }, setPlace] = useState({ now: 0, before: 0 });
  const [playing, setPlaying] = useState(false);
  const [zoom, setZoom] = useState(1.3);
  const frame = useRef<HTMLDivElement>(null);
  const last = scenes.length - 1;
  const scene = scenes[now];
  const opens = scenesOf(scenes, scene.step) === now;
  const go = (to: number) => setPlace((p) => ({ now: to, before: p.now }));

  useEffect(() => {
    const el = frame.current!;
    const size = new ResizeObserver(([e]) => setZoom(e.contentRect.width < 560 ? 1.9 : 1.3));
    size.observe(el);
    // Starts by itself the first time it is seen, unless the visitor prefers less motion.
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      seen.disconnect();
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(true);
    }, { threshold: 0.5 });
    seen.observe(el);
    return () => { size.disconnect(); seen.disconnect(); };
  }, []);

  useEffect(() => {
    if (!playing) return;
    // The first screen of a step stays longer, so the step can be read.
    const timer = setTimeout(() => (now === last ? setPlaying(false) : go(now + 1)), (HOLD[scene.act ?? ''] ?? 2200) + (opens ? 1100 : 0));
    return () => clearTimeout(timer);
  }, [playing, now, last, opens, scene.act]);

  const press = () => {
    if (!playing && now === last) go(0);
    setPlaying(!playing);
  };

  // While a screen has nothing to point to, the pointer rests where it was.
  const at = scene.at ?? scenes.slice(0, now).findLast((s) => s.at)?.at ?? [50, 50, 0, 0];
  const label = playing ? t.pause : now === last ? t.again : t.play;

  return (
    <div className="walk">
      <div className="demo">
        <div className="frame" ref={frame} role="img" aria-label={t.example + title}>
          <div className="camera" style={{ transform: camera(scene.at, zoom) }}>
            {scenes.map((s, i) => Math.abs(i - now) <= 1 || i === before ? (
              <img key={s.img} src={shot(`/guides/${s.img}.webp`)} alt="" width={1400} height={875} className={i === now ? 'now' : i === before ? 'before' : ''} />
            ) : null)}
            {scene.at && <span key={now} className={`ring ${scene.act}`} style={{ left: `${at[0]}%`, top: `${at[1]}%`, width: `${at[2]}%`, height: `${at[3]}%`, animationDelay: `${TRAVEL + (opens ? 500 : 0)}ms` }} />}
            <svg className="pointer" viewBox="0 0 24 24" aria-hidden="true" style={{ left: `${at[0] + at[2] / 2}%`, top: `${at[1] + at[3] / 2}%`, opacity: scene.at ? 1 : 0, transform: `scale(${1 / zoom})` }}>
              <path d="M4 2v17l4.6-4.1 2.9 6.6 3-1.3-2.9-6.5H18z" fill="#1a1b1e" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
        <p className="caption" aria-hidden="true"><b>{scene.step + 1}</b>{steps[scene.step].title}</p>
        <div className="bar">
          <button type="button" onClick={press}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d={playing ? 'M6 4v10M12 4v10' : 'M6 3.5v11L14 9z'} /></svg>
            {label}
          </button>
          <span className="track"><i style={{ width: `${((now + 1) / scenes.length) * 100}%` }} /></span>
        </div>
      </div>
      <ol className="steps">
        {steps.map((s, i) => (
          <li key={s.title} className={i === scene.step ? 'on' : undefined} aria-current={i === scene.step ? 'step' : undefined}>
            <button type="button" onClick={() => go(scenesOf(scenes, i))}><strong>{s.title}</strong>{s.text}</button>
          </li>
        ))}
      </ol>
    </div>
  );
}
