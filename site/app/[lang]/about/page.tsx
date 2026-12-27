import type { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/components/Chrome';
import { alternates, at, langOf, textFor } from '@/lib/text';

export const dynamic = 'force-dynamic';
type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await langOf(params);
  const t = textFor(lang);
  return { title: t.about, description: t.aboutDescription, alternates: alternates(lang, '/about') };
}

export default async function About({ params }: Props) {
  const lang = await langOf(params);
  const t = textFor(lang);
  return (
    <>
      <Header lang={lang} path="/about" />
      <main className="wrap about">
        <h1>{t.aboutTitle}</h1>
        <div>
          {t.aboutText.map(([heading, text]) => <section key={heading}><h2>{heading}</h2><p>{text}</p></section>)}
          <Link href={at(lang, '/ams')} className="next">{t.aboutLink}</Link>
        </div>
      </main>
    </>
  );
}
