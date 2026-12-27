import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Footer, Header } from '@/components/Chrome';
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
  return guide ? { title: lang === 'km' ? `${guide.title} AMS` : `${guide.title} with AMS`, description: guide.intro, alternates: alternates(lang, `/ams/guides/${slug}`) } : {};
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
  const next = all[all.findIndex((g) => g.slug === slug) + 1];
  return (
    <>
      <Header lang={lang} path={`/ams/guides/${slug}`} links={[['AMS', at(lang, '/ams')]]} />
      <main className={scenes ? 'guide wide' : 'guide'}>
        <Link href={at(lang, '/ams#guides')} className="muted">{t.guides}</Link>
        <h1>{guide.title}</h1>
        <p className="lead muted">{guide.intro}</p>
        {guide.videoUrl && <Video url={guide.videoUrl} title={guide.title} />}
        {scenes
          ? <Walkthrough title={guide.title} steps={guide.steps} scenes={scenes} t={t.play} />
          : <ol>{guide.steps.map((s) => <li key={s}>{s}</li>)}</ol>}
        {next && <Link className="next" href={at(lang, `/ams/guides/${next.slug}`)}>{t.next}{next.title}</Link>}
      </main>
      <Footer lang={lang} />
    </>
  );
}
