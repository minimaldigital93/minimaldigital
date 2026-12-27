import type { NextConfig } from 'next';

const config: NextConfig = {
  output: 'standalone',
  outputFileTracingRoot: __dirname,
  poweredByHeader: false,
  images: { unoptimized: true },
  // Pages live under app/[lang]. Khmer addresses start with /km; English ones have no prefix.
  redirects: async () => [{ source: '/en/:path*', destination: '/:path*', permanent: true }],
  rewrites: async () => ({
    beforeFiles: [
      { source: '/', destination: '/en' },
      // Everything except Khmer pages, Next's own files and files with an extension.
      { source: '/:path((?!km$|km/|en$|en/|_next/)[^.]+)', destination: '/en/:path' },
    ],
    afterFiles: [],
    fallback: [],
  }),
};

export default config;
