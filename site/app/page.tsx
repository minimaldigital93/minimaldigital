import Link from 'next/link';
import { Footer, Header } from '@/components/Chrome';
import Screens from '@/components/Screens';

export const dynamic = 'force-dynamic';

export default function Home() {
  return (
    <>
      <Header links={[['AMS', '/ams']]} />
      <main>
        <section className="hero">
          <h1>Software, made simple.</h1>
          <Screens />
        </section>
        <section className="wrap" aria-label="AMS">
          <Link href="/ams" className="product">
            <span>
              <span className="name">AMS</span>
              <span className="what">Apartment management</span>
              <span className="go">View AMS</span>
            </span>
            <span className="peek"><img src="/screens/phone.jpg" alt="AMS dashboard on a phone" width={585} height={1266} /></span>
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
