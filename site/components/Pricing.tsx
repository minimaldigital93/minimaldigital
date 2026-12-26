'use client';

import { useState } from 'react';
import type { Plan } from '@/lib/db';

const usd = (cents: number) => '$' + (cents % 100 ? (cents / 100).toFixed(2) : String(cents / 100));

export default function Pricing({ plans, amsUrl }: { plans: Plan[]; amsUrl: string }) {
  const [cycle, setCycle] = useState<'monthly' | 'yearly'>('monthly');
  return (
    <>
      <div className="row">
        <h2>Pricing</h2>
        <div className="period" role="group" aria-label="Billing period">
          <button type="button" aria-pressed={cycle === 'monthly'} onClick={() => setCycle('monthly')}>Monthly</button>
          <button type="button" aria-pressed={cycle === 'yearly'} onClick={() => setCycle('yearly')}>Yearly</button>
        </div>
      </div>
      <div className="list">
        {plans.map((p) => (
          <a key={p.slug} href={`${amsUrl}/subscribe?plan=${p.slug}&billing_cycle=${cycle}`}>
            <span className="n">{p.name}</span>
            <span className="muted">Up to {p.rooms} rooms</span>
            <span className="p">{usd(p[cycle])} a {cycle === 'monthly' ? 'month' : 'year'}</span>
            <span className="b">Buy</span>
          </a>
        ))}
      </div>
      {/* Official logo from bakong.nbc.gov.kh. Do not redraw or recolour it. */}
      <p className="khqr">
        <img src="/khqr.svg" alt="KHQR" width={133} height={32} />
        <span>Pay with KHQR from any Cambodian banking app that supports it.</span>
      </p>
    </>
  );
}
