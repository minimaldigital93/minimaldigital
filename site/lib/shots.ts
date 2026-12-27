import type { Lang } from './text';

// The version changes whenever a picture changes (see next.config.ts), so browsers never show an old one.
export const shot = (path: string) => `${path}?v=${process.env.SHOTS}`;
export const screen = (lang: Lang, file: string) => shot(`/screens/${lang === 'km' ? 'km/' : ''}${file}`);
