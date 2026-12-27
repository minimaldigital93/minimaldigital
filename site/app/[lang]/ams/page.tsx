import type { Metadata } from 'next';
import { Footer, Header } from '@/components/Chrome';
import Parts from '@/components/Parts';
import Pricing from '@/components/Pricing';
import { getGuides, getPlans, getSetting } from '@/lib/db';
import { screen } from '@/lib/shots';
import { alternates, langOf, textFor } from '@/lib/text';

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
          <div className="phone"><img src={screen(lang, 'phone/dash.webp')} alt={t.phoneAlt} width={585} height={1266} /></div>
        </section>
        <section className="wrap screen" aria-label="AMS">
          <img src={screen(lang, 'rev.jpg')} alt={t.incomeAlt} width={1600} height={1000} />
          <p className="muted">{t.sample}</p>
          <ul className="does">{t.does.map((d) => <li key={d}>{d}</li>)}</ul>
        </section>
        <section id="pricing" className="wrap block">
          <Pricing plans={getPlans()} amsUrl={getSetting('ams_url')} t={t.price} />
        </section>
        <section id="guides" className="wrap block last">
          <h2>{t.guides}</h2>
          <p className="lead muted">{t.guidesLead}</p>
          <div className="parts"><Parts lang={lang} guides={getGuides(lang)} /></div>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
