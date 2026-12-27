import type { MetadataRoute } from 'next';
import { getGuides } from '@/lib/db';

export const dynamic = 'force-dynamic';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://minimaldigital.dev';
  return ['', '/ams', '/about', ...getGuides().map((g) => `/ams/guides/${g.slug}`)].map((p) => ({ url: base + p }));
}
