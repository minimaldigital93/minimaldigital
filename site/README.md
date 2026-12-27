# minimaldigital.dev

The company website: a home page, the AMS product page and the AMS guides.
Next.js with a SQLite database (Node's built-in `node:sqlite`, so there is no database server to run). Needs Node 22.13 or later.

```bash
npm ci
npm run dev                 # http://localhost:3000
npm run build && npm start  # production
```

## Content

The database is created on first start at `data/site.db`, or at `DATABASE_PATH`. Changes show on the next page load.

```sql
UPDATE settings SET value = 'you@example.com' WHERE key = 'contact_email';  -- shows the contact line
UPDATE settings SET value = '012345678' WHERE key = 'contact_phone';
UPDATE settings SET value = 'https://t.me/yourname' WHERE key = 'telegram_url';
UPDATE guides SET video_url = 'https://youtu.be/...' WHERE slug = 'getting-started';
UPDATE plans SET monthly_cents = 299, yearly_cents = 2900 WHERE slug = 'starter';
```

Prices are only for display. AMS charges its own plan prices, so change both together.
The Buy links go to `ams_url` in `settings`.

## Hosting

`npm run build` writes a self-contained server to `.next/standalone`. Build on a machine with at least 2 GB of memory, copy that folder to the server and run it behind the web server:

```bash
NODE_ENV=production HOSTNAME=127.0.0.1 PORT=3100 DATABASE_PATH=/var/lib/minimaldigital/site.db node server.js
```

Keep the database outside the release folder so that a new release does not replace it.

## Animated guides

`components/Walkthrough.tsx` plays recorded AMS screens from `public/guides/`. `lib/walkthroughs.json` says which
screen belongs to which guide step (counted from 0) and where the pointer goes, in % of the screen. If you change the
number or order of a guide's steps in the database, change that file too. A guide with a `video_url` shows the video instead.

## Languages

English pages have no prefix (`/ams`); Khmer pages sit under `/km` (`/km/ams`). `next.config.ts` maps the addresses, pages live in `app/[lang]`.

- Fixed words: `lib/text.ts`, both languages side by side.
- Guide text: both languages in `lib/seed.ts`. After a change, raise `guidesVersion` there; the next start writes the guides into the database again. `video_url` is kept.
- Khmer AMS pictures: `public/screens/km`, `public/guides/km`, pointer positions in `lib/walkthroughs.km.json`.

## Home page screens

`components/Screens.tsx` shows the same eight AMS screens on Desktop, Tablet and Phone tabs. Pictures: `public/screens` (1600x1000 jpg), `public/screens/tablet` (1025x1475 webp) and `public/screens/phone` (585x1266 webp), each repeated under `public/screens/km` in Khmer.

## Guides

Ten guides in four parts; `lib/parts.ts` sets the order. Each step is a title and a text. The two "save on your phone" guides use drawn phone menus around real AMS screens.

AMS pictures get a `?v=` fingerprint (`next.config.ts`, `lib/shots.ts`), so a changed picture is never shown from an old browser copy. Always build their addresses with `shot()` or `screen()`.
