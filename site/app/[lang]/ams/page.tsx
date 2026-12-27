import type { Metadata } from 'next';
import Link from 'next/link';
import { Footer, Header } from '@/components/Chrome';
import Pricing from '@/components/Pricing';
import { getGuides, getPlans, getSetting } from '@/lib/db';
import { alternates, at, langOf, textFor } from '@/lib/text';

export const dynamic = 'force-dynamic';
type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await langOf(params);
  const t = textFor(lang);
  return { title: t.amsTitle, description: t.amsDescription, alternates: alternates(lang, '/ams') };
}

export default async function Ams({ params }: Props) {
  const lang = await langOf(params);
  const t = textFor(lang);
  const screens = lang === 'km' ? '/screens/km' : '/screens';
  return (
    <>
      <Header lang={lang} path="/ams" sections={[[t.pricing, '#pricing'], [t.guides, '#guides']]} />
      <main>
        <section className="wrap intro">
          <div>
            <h1>AMS</h1>
            <p className="muted">{t.amsLead}</p>
            <a href="#pricing" className="buy">{t.buyAms}</a>
          </div>
          <div className="phone"><img src={`${screens}/phone.jpg`} alt={t.phoneAlt} width={585} height={1266} /></div>
        </section>
        <section className="wrap screen" aria-label="AMS">
          <img src={`${screens}/rev.jpg`} alt={t.incomeAlt} width={1600} height={1000} />
          <p className="muted">{t.sample}</p>
          <ul className="does">{t.does.map((d) => <li key={d}>{d}</li>)}</ul>
        </section>
        <section id="pricing" className="wrap block">
          <Pricing plans={getPlans()} amsUrl={getSetting('ams_url')} t={t.price} />
        </section>
        <section id="guides" className="wrap block last">
          <h2>{t.guides}</h2>
          <div className="list">
            {getGuides(lang).map((g) => (
              <Link key={g.slug} href={at(lang, `/ams/guides/${g.slug}`)}>
                <span className="n">{g.title}</span>
                <span className="muted">{g.intro}</span>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
