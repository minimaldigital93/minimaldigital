import type { Metadata } from 'next';
import Link from 'next/link';
import { Footer, Header } from '@/components/Chrome';
import Pricing from '@/components/Pricing';
import { getGuides, getPlans, getSetting } from '@/lib/db';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: 'AMS, apartment management',
  description: 'Apartment management, made simple. Rooms, tenants, bills and payments in one app, in Khmer and English.',
  alternates: { canonical: '/ams' },
};

export default function Ams() {
  return (
    <>
      <Header links={[['Pricing', '#pricing'], ['Guides', '#guides']]} />
      <main>
        <section className="wrap intro">
          <div>
            <h1>AMS</h1>
            <p className="muted">Apartment management, made simple.</p>
            <a href="#pricing" className="buy">Buy AMS</a>
          </div>
          <div className="phone"><img src="/screens/phone.jpg" alt="AMS dashboard on a phone" width={585} height={1266} /></div>
        </section>
        <section className="wrap screen" aria-label="AMS screen">
          <img src="/screens/rev.jpg" alt="AMS revenue and expense page showing income, expenses and net profit" width={1600} height={1000} />
          <p className="muted">Shown with sample data</p>
          <ul className="does"><li>Rooms and tenants</li><li>Bills and payments</li><li>Income and expenses</li><li>Khmer and English</li></ul>
        </section>
        <section id="pricing" className="wrap block">
          <Pricing plans={getPlans()} amsUrl={getSetting('ams_url')} />
        </section>
        <section id="guides" className="wrap block last">
          <h2>Guides</h2>
          <div className="list">
            {getGuides().map((g) => (
              <Link key={g.slug} href={`/ams/guides/${g.slug}`}>
                <span className="n">{g.title}</span>
                <span className="muted">{g.intro}</span>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
