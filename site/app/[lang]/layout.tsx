import '@fontsource/jost/400.css';
import '@fontsource/jost/500.css';
import '@fontsource/tenor-sans/400.css';
import '@fontsource/noto-sans-khmer/400.css';
import '@fontsource/noto-sans-khmer/500.css';
import '@fontsource/noto-serif-khmer/400.css';
import '../globals.css';
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Footer } from '@/components/Chrome';
import { screen } from '@/lib/shots';
import { langOf, textFor } from '@/lib/text';

type Props = { children: ReactNode; params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await langOf(params);
  return {
    metadataBase: new URL('https://minimaldigital.dev'),
    title: { default: 'minimaldigital', template: '%s | minimaldigital' },
    description: textFor(lang).siteDescription,
    openGraph: { siteName: 'minimaldigital', type: 'website', locale: lang === 'km' ? 'km_KH' : 'en_US', images: [screen(lang, 'dash.jpg')] },
  };
}

export const viewport: Viewport = { themeColor: '#e4e5e9' };

export default async function Layout({ children, params }: Props) {
  const lang = await langOf(params);
  return (
    <html lang={lang}>
      <body>
        {children}
        <Footer lang={lang} />
      </body>
    </html>
  );
}
