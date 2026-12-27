import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { guides, guidesVersion, plans, settings } from './seed';
import type { Lang } from './text';

export type Plan = { slug: string; name: string; rooms: number; monthly: number; yearly: number };
export type Step = { title: string; text: string };
export type Guide = { slug: string; title: string; intro: string; steps: Step[]; videoUrl: string | null };

let db: DatabaseSync | undefined;

function open(): DatabaseSync {
  if (db) return db;
  const file = resolve(/*turbopackIgnore: true*/ process.env.DATABASE_PATH ?? 'data/site.db');
  mkdirSync(dirname(file), { recursive: true });
  const d = new DatabaseSync(file);
  d.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA busy_timeout = 3000;
    CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS plans (
      slug TEXT PRIMARY KEY, name TEXT NOT NULL, rooms INTEGER NOT NULL,
      monthly_cents INTEGER NOT NULL, yearly_cents INTEGER NOT NULL, position INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS guides (
      slug TEXT PRIMARY KEY, title TEXT NOT NULL, intro TEXT NOT NULL,
      steps TEXT NOT NULL, -- one step per line: title | text
      video_url TEXT, position INTEGER NOT NULL
    );
  `);
  // First run only: later edits in the database are never overwritten.
  const s = d.prepare('INSERT OR IGNORE INTO settings VALUES (?, ?)');
  for (const [k, v] of Object.entries(settings)) s.run(k, v);
  if (!d.prepare('SELECT 1 FROM plans').get()) {
    const q = d.prepare('INSERT OR IGNORE INTO plans VALUES (?, ?, ?, ?, ?, ?)');
    plans.forEach((p, i) => q.run(p.slug, p.name, p.rooms, p.monthly, p.yearly, i));
  }
  // Older databases do not have the Khmer columns.
  const has = new Set(d.prepare('PRAGMA table_info(guides)').all().map((c) => c.name));
  for (const c of ['title_km', 'intro_km', 'steps_km']) if (!has.has(c)) d.exec(`ALTER TABLE guides ADD COLUMN ${c} TEXT`);
  if (Number(d.prepare('PRAGMA user_version').get()?.user_version) < guidesVersion) {
    const q = d.prepare(`
      INSERT INTO guides (slug, title, intro, steps, title_km, intro_km, steps_km, position) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT (slug) DO UPDATE SET title = excluded.title, intro = excluded.intro, steps = excluded.steps,
        title_km = excluded.title_km, intro_km = excluded.intro_km, steps_km = excluded.steps_km, position = excluded.position
    `);
    const lines = (steps: [string, string][]) => steps.map((s) => s.join(' | ')).join('\n');
    d.exec('BEGIN IMMEDIATE');
    guides.forEach(({ slug, en, km }, i) => q.run(slug, en.title, en.intro, lines(en.steps), km.title, km.intro, lines(km.steps), i));
    d.exec(`PRAGMA user_version = ${guidesVersion}; COMMIT`);
  }
  return (db = d);
}

export function getSetting(key: string): string {
  const row = open().prepare('SELECT value FROM settings WHERE key = ?').get(key);
  return row ? String(row.value) : '';
}

export function getPlans(): Plan[] {
  return open().prepare('SELECT * FROM plans ORDER BY position').all().map((r) => ({
    slug: String(r.slug), name: String(r.name), rooms: Number(r.rooms),
    monthly: Number(r.monthly_cents), yearly: Number(r.yearly_cents),
  }));
}

// A guide without Khmer text is shown in English.
const toGuide = (r: Record<string, unknown>, lang: Lang): Guide => ({
  slug: String(r.slug), title: String((lang === 'km' && r.title_km) || r.title), intro: String((lang === 'km' && r.intro_km) || r.intro),
  steps: String((lang === 'km' && r.steps_km) || r.steps).split('\n').filter(Boolean).map((line) => {
    const [title, text = ''] = line.split(' | ');
    return { title, text };
  }),
  videoUrl: r.video_url ? String(r.video_url) : null,
});

export function getGuides(lang: Lang): Guide[] {
  return open().prepare('SELECT * FROM guides ORDER BY position').all().map((r) => toGuide(r, lang));
}

export function getGuide(slug: string, lang: Lang): Guide | undefined {
  const row = open().prepare('SELECT * FROM guides WHERE slug = ?').get(slug);
  return row && toGuide(row, lang);
}
