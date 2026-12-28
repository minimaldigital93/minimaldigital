import Link from 'next/link';
import { getSetting } from '@/lib/db';
import { at, type Lang, textFor } from '@/lib/text';

/** `path` is the English address of the page, so the switch can open the same page in the other language. `sections` are links within the page. */
export function Header({ lang, path, sections = [] }: { lang: Lang; path: string; sections?: [string, string][] }) {
  const t = textFor(lang);
  const contact = ['contact_email', 'contact_phone', 'telegram_url'].some((k) => getSetting(k));
  return (
    <header className="wrap top">
      {/* The logo file has a wide black border; the address shows only the part around the name. */}
      <Link href={at(lang, '/')} className="logo"><img src="/logo.svg#svgView(viewBox(270,240,1860,480))" alt="minimaldigital" width={1860} height={480} /></Link>
      <nav aria-label="Main">
        {/* The menu opens on hover or keyboard focus. On touch screens the link opens the products page. */}
        <span className="menu">
          <Link href={at(lang, '/products')}>{t.products}</Link>
          <span className="sub"><Link href={at(lang, '/ams')}>AMS<small>{t.amsWhat}</small></Link></span>
        </span>
        {sections.map(([label, href]) => <a key={href} href={href} className="section">{label}</a>)}
        <Link href={at(lang, '/about')}>{t.about}</Link>
        {contact && <a href="#contact">{t.contact}</a>}
      </nav>
      {lang === 'km' ? <a className="lang" href={path} hrefLang="en" lang="en">English</a> : <a className="lang" href={at('km', path)} hrefLang="km" lang="km">ខ្មែរ</a>}
    </header>
  );
}

// 012345678 is shown as 012 345 678 and dialled as +85512345678. A number saved with spaces is shown as saved.
const spaced = (phone: string) => phone.replace(/^(\d{3})(\d{3})(\d{3,4})$/, '$1 $2 $3');
const dial = (phone: string) => phone.replace(/[^\d+]/g, '').replace(/^0/, '+855');
const handle = (url: string) => '@' + url.replace(/\/+$/, '').split('/').pop();

export function Footer({ lang }: { lang: Lang }) {
  const t = textFor(lang);
  const email = getSetting('contact_email');
  const phone = getSetting('contact_phone');
  const telegram = getSetting('telegram_url');
  return (
    <footer id="contact">
      <div className="wrap">
        <p className="brand">minimaldigital</p>
        <dl>
          {phone && <div><dt>{t.phone}</dt><dd><a href={`tel:${dial(phone)}`}>{spaced(phone)}</a></dd></div>}
          {telegram && <div><dt>{t.telegram}</dt><dd><a href={telegram}>{handle(telegram)}</a></dd></div>}
          {email && <div><dt>{t.email}</dt><dd><a href={`mailto:${email}`}>{email}</a></dd></div>}
        </dl>
        <div className="small">
          <span>© {new Date().getFullYear()} minimaldigital</span>
          <span>{t.place}</span>
        </div>
      </div>
    </footer>
  );
}
