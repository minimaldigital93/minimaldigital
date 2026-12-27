'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function NotFound() {
  const km = /^\/km(\/|$)/.test(usePathname() ?? '');
  return (
    <main className="guide">
      <h1>{km ? 'រកមិនឃើញទំព័រនេះទេ' : 'This page doesn’t exist'}</h1>
      <Link className="next" href={km ? '/km' : '/'}>{km ? 'ត្រឡប់ទៅទំព័រដើម' : 'Go to the home page'}</Link>
    </main>
  );
}
