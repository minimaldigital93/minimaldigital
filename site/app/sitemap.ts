import type { MetadataRoute } from 'next';
import { getGuides } from '@/lib/db';
import { at } from '@/lib/text';

export const dynamic = 'force-dynamic';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://minimaldigital.dev';
  const paths = ['/', '/products', '/ams', '/about', ...getGuides('en').map((g) => `/ams/guides/${g.slug}`)];
  return paths.flatMap((p) => {
    const languages = { en: base + p, km: base + at('km', p) };
    return Object.values(languages).map((url) => ({ url, alternates: { languages } }));
  });
}
