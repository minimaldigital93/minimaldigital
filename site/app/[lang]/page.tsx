import type { Metadata } from 'next';
import Link from 'next/link';
import { Footer, Header } from '@/components/Chrome';
import Screens from '@/components/Screens';
import { alternates, at, langOf, textFor } from '@/lib/text';

export const dynamic = 'force-dynamic';
type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { alternates: alternates(await langOf(params), '/') };
}

export default async function Home({ params }: Props) {
  const lang = await langOf(params);
  const t = textFor(lang);
  return (
    <>
      <Header lang={lang} path="/" links={[['AMS', at(lang, '/ams')]]} />
      <main>
        <section className="hero">
          <h1>{t.heroTitle}</h1>
          <Screens lang={lang} names={t.screens} devices={t.devices} play={t.play} />
        </section>
        <section className="wrap" aria-label="AMS">
          <Link href={at(lang, '/ams')} className="product">
            <span>
              <span className="name">AMS</span>
              <span className="what">{t.amsWhat}</span>
              <span className="go">{t.viewAms}</span>
            </span>
            <span className="peek"><img src={`/screens/${lang === 'km' ? 'km/' : ''}phone.jpg`} alt={t.phoneAlt} width={585} height={1266} /></span>
          </Link>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
