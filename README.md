# Stropp Photography

An art-directed portfolio: the Work page is a sequenced edit, like a photo
book, with series of numbered plates set at deliberate sizes and positions.
Index is a contact sheet of everything; Info is the bio and contact details.
Built with Next.js (App Router) and Tailwind CSS v4.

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

2. They show up on the **Index** page right away.

3. To put a photo into the **Work** sequence, add it to `lib/curation.ts`.
   That file is the whole edit: the series, their order, titles and notes,
   and for each row its layout (`full`, `single`, `pair`, `grid`), placement
   and caption. Each photo needs an `alt` description too.

## Editing site text

Name, tagline, bio, contact email, Instagram and "available for" live in
`lib/site-config.ts`. Series titles, notes and captions live in
`lib/curation.ts`.

## Deploying

Any Next.js host works (Vercel, Netlify, etc.).
