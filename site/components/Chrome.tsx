import Link from 'next/link';
import { getSetting } from '@/lib/db';

export function Header({ links }: { links: [string, string][] }) {
  const contact = getSetting('contact_email') !== '';
  return (
    <header className="wrap top">
      <Link href="/" className="brand">minimaldigital</Link>
      <nav aria-label="Main">
        {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        {contact && <a href="#contact">Contact</a>}
      </nav>
    </header>
  );
}

export function Footer() {
  const email = getSetting('contact_email');
  return (
    <footer id="contact">
      <div className="wrap">
        {email ? <a className="big" href={`mailto:${email}`}>{email}</a> : <p className="big">minimaldigital</p>}
        <div className="small">
          <span>© {new Date().getFullYear()} minimaldigital</span>
          <span>Phnom Penh, Cambodia</span>
        </div>
      </div>
    </footer>
  );
}
