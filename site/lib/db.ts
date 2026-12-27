import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { guides, guidesKm, plans, settings } from './seed';
import type { Lang } from './text';

export type Plan = { slug: string; name: string; rooms: number; monthly: number; yearly: number };
export type Guide = { slug: string; title: string; intro: string; steps: string[]; videoUrl: string | null };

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
      steps TEXT NOT NULL, -- one step per line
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
  if (!d.prepare('SELECT 1 FROM guides').get()) {
    const q = d.prepare('INSERT OR IGNORE INTO guides (slug, title, intro, steps, position) VALUES (?, ?, ?, ?, ?)');
    guides.forEach((g, i) => q.run(g.slug, g.title, g.intro, g.steps.join('\n'), i));
  }
  // Khmer guide text was added later: older databases get the columns, and only empty ones are filled.
  const has = new Set(d.prepare('PRAGMA table_info(guides)').all().map((c) => c.name));
  for (const c of ['title_km', 'intro_km', 'steps_km']) if (!has.has(c)) d.exec(`ALTER TABLE guides ADD COLUMN ${c} TEXT`);
  const k = d.prepare('UPDATE guides SET title_km = ?, intro_km = ?, steps_km = ? WHERE slug = ? AND title_km IS NULL');
  for (const [slug, g] of Object.entries(guidesKm)) k.run(g.title, g.intro, g.steps.join('\n'), slug);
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
  steps: String((lang === 'km' && r.steps_km) || r.steps).split('\n').filter(Boolean),
  videoUrl: r.video_url ? String(r.video_url) : null,
});

export function getGuides(lang: Lang): Guide[] {
  return open().prepare('SELECT * FROM guides ORDER BY position').all().map((r) => toGuide(r, lang));
}

export function getGuide(slug: string, lang: Lang): Guide | undefined {
  const row = open().prepare('SELECT * FROM guides WHERE slug = ?').get(slug);
  return row && toGuide(row, lang);
}
