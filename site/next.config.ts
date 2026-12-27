import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { NextConfig } from 'next';

// One fingerprint for all AMS pictures. It is part of their addresses, see lib/shots.ts.
function fingerprint(): string {
  const hash = createHash('sha256');
  for (const folder of ['public/screens', 'public/guides']) {
    const root = join(__dirname, folder);
    if (!existsSync(root)) continue;
    const files = readdirSync(root, { recursive: true, withFileTypes: true }).filter((f) => f.isFile());
    for (const f of files.map((f) => join(f.parentPath, f.name)).sort()) hash.update(readFileSync(f));
  }
  return hash.digest('hex').slice(0, 8);
}

const config: NextConfig = {
  output: 'standalone',
  outputFileTracingRoot: __dirname,
  poweredByHeader: false,
  env: { SHOTS: fingerprint() },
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
