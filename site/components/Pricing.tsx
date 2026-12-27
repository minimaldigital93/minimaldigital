'use client';

import { useState } from 'react';
import type { Plan } from '@/lib/db';
import type { Text } from '@/lib/text';

const usd = (cents: number) => '$' + (cents % 100 ? (cents / 100).toFixed(2) : String(cents / 100));

export default function Pricing({ plans, amsUrl, t }: { plans: Plan[]; amsUrl: string; t: Text['price'] }) {
  const [cycle, setCycle] = useState<'monthly' | 'yearly'>('monthly');
  return (
    <>
      <div className="row">
        <h2>{t.title}</h2>
        <div className="period" role="group" aria-label={t.period}>
          <button type="button" aria-pressed={cycle === 'monthly'} onClick={() => setCycle('monthly')}>{t.monthly}</button>
          <button type="button" aria-pressed={cycle === 'yearly'} onClick={() => setCycle('yearly')}>{t.yearly}</button>
        </div>
      </div>
      <div className="list">
        {plans.map((p) => (
          <a key={p.slug} href={`${amsUrl}/subscribe?plan=${p.slug}&billing_cycle=${cycle}`}>
            <span className="n">{p.name}</span>
            <span className="muted">{t.rooms.replace('{n}', String(p.rooms))}</span>
            <span className="p">{(cycle === 'monthly' ? t.month : t.year).replace('{p}', () => usd(p[cycle]))}</span>
            <span className="buy">{t.buy}</span>
          </a>
        ))}
      </div>
      {/* Official logo from bakong.nbc.gov.kh. Do not redraw or recolour it. */}
      <p className="khqr">
        <img src="/khqr.svg" alt="KHQR" width={133} height={32} />
        <span>{t.khqr}</span>
      </p>
    </>
  );
}
