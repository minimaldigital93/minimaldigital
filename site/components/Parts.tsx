import Link from 'next/link';
import type { Guide } from '@/lib/db';
import { parts } from '@/lib/parts';
import { at, type Lang, textFor } from '@/lib/text';

/** All guides, grouped into parts and numbered in order. */
export default function Parts({ lang, guides, current }: { lang: Lang; guides: Guide[]; current?: string }) {
  const t = textFor(lang);
  return parts.map((part) => (
    <div key={part.key} className="part">
      <h3>{t.parts[part.key]}</h3>
      <ul>
        {part.slugs.map((slug) => {
          const i = guides.findIndex((g) => g.slug === slug);
          return i < 0 ? null : (
            <li key={slug}>
              <Link href={at(lang, `/ams/guides/${slug}`)} aria-current={slug === current ? 'page' : undefined}>
                <b>{i + 1}</b>
                <span>{guides[i].title}{!current && <small>{guides[i].intro}</small>}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  ));
}
