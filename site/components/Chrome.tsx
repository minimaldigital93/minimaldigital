import Link from 'next/link';
import { getSetting } from '@/lib/db';

export function Header({ links }: { links: [string, string][] }) {
  const contact = ['contact_email', 'contact_phone', 'telegram_url'].some((k) => getSetting(k));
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

// 010552223 is shown as 010 552 223 and dialled as +85510552223.
const spaced = (phone: string) => phone.replace(/^(\d{3})(\d{3})(\d{3,4})$/, '$1 $2 $3');
const dial = (phone: string) => phone.replace(/[^\d+]/g, '').replace(/^0/, '+855');

export function Footer() {
  const email = getSetting('contact_email');
  const phone = getSetting('contact_phone');
  const telegram = getSetting('telegram_url');
  return (
    <footer id="contact">
      <div className="wrap">
        {email ? <a className="big" href={`mailto:${email}`}>{email}</a> : <p className="big">minimaldigital</p>}
        {(phone || telegram) && (
          <p className="reach">
            {phone && <a href={`tel:${dial(phone)}`}>{spaced(phone)}</a>}
            {telegram && <a href={telegram}>Telegram</a>}
          </p>
        )}
        <div className="small">
          <span>© {new Date().getFullYear()} minimaldigital</span>
          <span>Phnom Penh, Cambodia</span>
        </div>
      </div>
    </footer>
  );
}
