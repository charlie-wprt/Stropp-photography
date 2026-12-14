# Stropp Photography

A photography portfolio. The home page (`/`) has the name, the opening
photograph and a contents list. **Work** (`/work`) is the full edit laid out
as a photo book you page through (click either half, use the arrow keys or
swipe); `/work?story=<slug>` opens it at a story. **Info** has contact
details. Built with Next.js (App Router) and Tailwind CSS v4.

## Running it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Adding photos

1. Copy them into the site, web-sized and with metadata (GPS, camera serial)
   stripped:

   ```bash
   node scripts/add-photos.mjs <series-slug> "/path/to/photo1.jpg" "/path/to/folder"
   ```

   Files land in `public/photos/<series-slug>/`. Add `--rotate=90` (or 180 or
   270) for film scans that come in sideways.

2. To put a photo into the **Work** sequence, add it to `lib/curation.ts`.
   That file is the whole edit: the series, their order, titles and notes,
   each story's full-bleed `opener`,
   and for each row its layout (`full`, `single`, `pair`, `grid`), placement
   and caption. Each photo needs an `alt` description too.

## Editing site text

Name, tagline, copyright holder, contact email and Instagram live in
`lib/site-config.ts`. Series titles, notes and captions live in
`lib/curation.ts`. The Terms & privacy page is `app/legal/page.tsx` and the
accessibility statement is `app/accessibility/page.tsx`; bump
`policiesUpdated` in `lib/site-config.ts` when you change either.

## Accessibility checklist for new photos

- Every photo needs an `alt` that describes what's in it (not the caption).
- Keep grey text on `text-muted` (it's tuned to pass WCAG AA contrast).
- Get a signed model release for anyone identifiable, and a parent's
  signature for anyone under 18, before posting.

## Deploying

Any Next.js host works (Vercel, Netlify, etc.).
