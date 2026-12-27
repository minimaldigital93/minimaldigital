import type { Metadata } from 'next';
import { Footer, Header } from '@/components/Chrome';
import Screens from '@/components/Screens';
import { alternates, langOf, textFor } from '@/lib/text';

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
      <Header lang={lang} path="/" />
      <main>
        <section className="hero">
          <h1>{t.heroTitle}</h1>
          <Screens lang={lang} names={t.screens} devices={t.devices} play={t.play} />
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
