import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Footer, Header } from '@/components/Chrome';
import Walkthrough, { type Scene } from '@/components/Walkthrough';
import { getGuide, getGuides } from '@/lib/db';
import walkthroughs from '@/lib/walkthroughs.json';

export const dynamic = 'force-dynamic';
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  return guide ? { title: `${guide.title} with AMS`, description: guide.intro, alternates: { canonical: `/ams/guides/${slug}` } } : {};
}

function Video({ url, title }: { url: string; title: string }) {
  const id = url.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/)([\w-]{11})/)?.[1];
  return id
    ? <iframe src={`https://www.youtube-nocookie.com/embed/${id}`} title={title} allow="fullscreen; picture-in-picture" loading="lazy" />
    : <video src={url} controls preload="metadata" aria-label={title} />;
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();
  // A video set in the database takes the place of the animation.
  const scenes = guide.videoUrl ? undefined : (walkthroughs as Record<string, Scene[]>)[slug];
  const all = getGuides();
  const next = all[all.findIndex((g) => g.slug === slug) + 1];
  return (
    <>
      <Header links={[['AMS', '/ams']]} />
      <main className={scenes ? 'guide wide' : 'guide'}>
        <Link href="/ams#guides" className="muted">Guides</Link>
        <h1>{guide.title}</h1>
        <p className="lead muted">{guide.intro}</p>
        {guide.videoUrl && <Video url={guide.videoUrl} title={guide.title} />}
        {scenes
          ? <Walkthrough title={guide.title} steps={guide.steps} scenes={scenes} />
          : <ol>{guide.steps.map((s) => <li key={s}>{s}</li>)}</ol>}
        {next && <Link className="next" href={`/ams/guides/${next.slug}`}>Next: {next.title}</Link>}
      </main>
      <Footer />
    </>
  );
}
