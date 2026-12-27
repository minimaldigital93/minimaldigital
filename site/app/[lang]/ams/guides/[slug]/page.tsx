import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Footer, Header } from '@/components/Chrome';
import Parts from '@/components/Parts';
import Walkthrough, { type Scene } from '@/components/Walkthrough';
import { getGuide, getGuides } from '@/lib/db';
import { alternates, at, langOf, textFor } from '@/lib/text';
import walkthroughs from '@/lib/walkthroughs.json';
import walkthroughsKm from '@/lib/walkthroughs.km.json';

export const dynamic = 'force-dynamic';
type Props = { params: Promise<{ lang: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const lang = await langOf(params);
  const guide = getGuide(slug, lang);
  return guide ? { title: guide.title.includes('AMS') ? guide.title : lang === 'km' ? `${guide.title} AMS` : `${guide.title} with AMS`, description: guide.intro, alternates: alternates(lang, `/ams/guides/${slug}`) } : {};
}

function Video({ url, title }: { url: string; title: string }) {
  const id = url.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/)([\w-]{11})/)?.[1];
  return id
    ? <iframe src={`https://www.youtube-nocookie.com/embed/${id}`} title={title} allow="fullscreen; picture-in-picture" loading="lazy" />
    : <video src={url} controls preload="metadata" aria-label={title} />;
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const lang = await langOf(params);
  const t = textFor(lang);
  const guide = getGuide(slug, lang);
  if (!guide) notFound();
  // A video set in the database takes the place of the animation.
  const scenes = guide.videoUrl ? undefined : ((lang === 'km' ? walkthroughsKm : walkthroughs) as Record<string, Scene[]>)[slug];
  const all = getGuides(lang);
  const i = all.findIndex((g) => g.slug === slug);
  const next = all[i + 1];
  const part = t.partOf.replace('{n}', String(i + 1)).replace('{all}', String(all.length));
  return (
    <>
      <Header lang={lang} path={`/ams/guides/${slug}`} />
      <div className="wrap journey">
        <nav aria-label={t.guides}>
          <Link href={at(lang, '/ams#guides')} className="muted">{t.guides}</Link>
          <Parts lang={lang} guides={all} current={slug} />
        </nav>
        <main>
          {/* On phones the list of parts folds away under the part number. */}
          <details key={slug}>
            <summary>{part}</summary>
            <Parts lang={lang} guides={all} current={slug} />
          </details>
          <p className="count">{part}</p>
          <h1>{guide.title}</h1>
          <p className="lead muted">{guide.intro}</p>
          {guide.videoUrl && <Video url={guide.videoUrl} title={guide.title} />}
          {scenes
            ? <Walkthrough key={slug} title={guide.title} steps={guide.steps} scenes={scenes} t={t.play} />
            : <ol className="steps">{guide.steps.map((s) => <li key={s.title}><span><strong>{s.title}</strong>{s.text}</span></li>)}</ol>}
          {next && <Link className="next" href={at(lang, `/ams/guides/${next.slug}`)}>{t.next}{next.title}</Link>}
        </main>
      </div>
      <Footer lang={lang} />
    </>
  );
}
