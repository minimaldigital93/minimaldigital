import type { Metadata } from 'next';
import Link from 'next/link';
import { Footer, Header } from '@/components/Chrome';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: 'About',
  description: 'minimaldigital is a startup team from Cambodia, building simple software that solves many kinds of problems.',
  alternates: { canonical: '/about' },
};

export default function About() {
  return (
    <>
      <Header links={[['AMS', '/ams']]} />
      <main className="wrap about">
        <h1>A startup team from Cambodia.</h1>
        <div>
          <p>We look for new ways to solve many kinds of problems, and turn them into software that is simple to use.</p>
          <p>minimaldigital is the brand we are building together.</p>
          <Link href="/ams" className="next">See AMS, our apartment app</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
