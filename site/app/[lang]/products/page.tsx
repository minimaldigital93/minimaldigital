import type { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/components/Chrome';
import Trio from '@/components/Trio';
import { alternates, at, langOf, textFor } from '@/lib/text';

export const dynamic = 'force-dynamic';
type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await langOf(params);
  const t = textFor(lang);
  return { title: t.products, description: t.productsDescription, alternates: alternates(lang, '/products') };
}

export default async function Products({ params }: Props) {
  const lang = await langOf(params);
  const t = textFor(lang);
  return (
    <>
      <Header lang={lang} path="/products" />
      <main className="wrap products">
        <h1>{t.products}</h1>
        <Link href={at(lang, '/ams')} className="product">
          <span>
            <span className="name">AMS</span>
            <span className="what">{t.amsWhat}</span>
            <span className="solves">{t.amsSolves}</span>
            <span className="for">{t.amsFor}</span>
            <span className="go">{t.viewAms}</span>
          </span>
          <Trio lang={lang} alt={t.trioAlt} />
        </Link>
      </main>
    </>
  );
}
