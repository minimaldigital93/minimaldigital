import type { Metadata } from 'next';
import Link from 'next/link';
import { Footer, Header } from '@/components/Chrome';
import { screen } from '@/lib/shots';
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
            <span className="go">{t.viewAms}</span>
          </span>
          <span className="peek"><img src={screen(lang, 'phone/dash.webp')} alt={t.phoneAlt} width={585} height={1266} /></span>
        </Link>
      </main>
      <Footer lang={lang} />
    </>
  );
}
