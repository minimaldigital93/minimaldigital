import '@fontsource/jost/400.css';
import '@fontsource/jost/500.css';
import '@fontsource/tenor-sans/400.css';
import './globals.css';
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  metadataBase: new URL('https://minimaldigital.dev'),
  title: { default: 'minimaldigital', template: '%s | minimaldigital' },
  description: 'Software, made simple. minimaldigital is the maker of AMS, apartment management software.',
  openGraph: { siteName: 'minimaldigital', type: 'website', images: ['/screens/dash.jpg'] },
};

export const viewport: Viewport = { themeColor: '#e4e5e9' };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
