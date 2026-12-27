import Link from 'next/link';
import { getSetting } from '@/lib/db';

export function Header({ links }: { links: [string, string][] }) {
  const contact = ['contact_email', 'contact_phone', 'telegram_url'].some((k) => getSetting(k));
  return (
    <header className="wrap top">
      <Link href="/" className="brand">minimaldigital</Link>
      <nav aria-label="Main">
        {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        <Link href="/about">About</Link>
        {contact && <a href="#contact">Contact</a>}
      </nav>
    </header>
  );
}

// 010552223 is shown as 010 552 223 and dialled as +85510552223.
const spaced = (phone: string) => phone.replace(/^(\d{3})(\d{3})(\d{3,4})$/, '$1 $2 $3');
const dial = (phone: string) => phone.replace(/[^\d+]/g, '').replace(/^0/, '+855');
const handle = (url: string) => '@' + url.replace(/\/+$/, '').split('/').pop();

export function Footer() {
  const email = getSetting('contact_email');
  const phone = getSetting('contact_phone');
  const telegram = getSetting('telegram_url');
  return (
    <footer id="contact">
      <div className="wrap">
        <p className="brand">minimaldigital</p>
        <dl>
          {email && <div><dt>Email:</dt><dd><a href={`mailto:${email}`}>{email}</a></dd></div>}
          {phone && <div><dt>Phone:</dt><dd><a href={`tel:${dial(phone)}`}>{spaced(phone)}</a></dd></div>}
          {telegram && <div><dt>Telegram:</dt><dd><a href={telegram}>{handle(telegram)}</a></dd></div>}
        </dl>
        <div className="small">
          <span>© {new Date().getFullYear()} minimaldigital</span>
          <span>Phnom Penh, Cambodia</span>
        </div>
      </div>
    </footer>
  );
}
