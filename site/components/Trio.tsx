import { screen } from '@/lib/shots';
import type { Lang } from '@/lib/text';

/** One picture of the AMS dashboard on a computer, a tablet and a phone. */
export default function Trio({ lang, alt }: { lang: Lang; alt: string }) {
  return (
    <span className="trio">
      <img src={screen(lang, 'dash.jpg')} alt={alt} width={1600} height={1000} />
      <img src={screen(lang, 'tablet/dash.webp')} alt="" width={1025} height={1475} />
      <img src={screen(lang, 'phone/dash.webp')} alt="" width={585} height={1266} />
    </span>
  );
}
