# Charles Stropp Photography

Editorial-style portfolio site: Home / Work / About / Contact. Built with
Next.js (App Router) + Tailwind CSS v4.

## Running it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Adding photos (no code changes needed)

- Film scans go in `public/images/film/`
- Digital exports go in `public/images/digital/`

Drop in `.jpg`, `.jpeg`, `.png`, `.webp`, or `.avif` files, then refresh the
Home or Work page in your browser. The Work page reads both folders fresh on
every request (newest files first), so there's no rebuild or manifest to
regenerate — just drag files in and reload.

## Instagram grid on the Contact page (v1)

The Contact page embeds your live Instagram grid via a free widget
(SnapWidget):

1. Go to https://snapwidget.com/embed-instagram-widget and connect
   `@charliestropp`.
2. Pick a grid layout, copy the generated `<iframe>`'s `src` URL.
3. Copy `.env.local.example` to `.env.local` and set:
   ```
   NEXT_PUBLIC_SNAPWIDGET_URL=<the src url>
   ```
4. Restart `npm run dev`.

Until that's set, the Contact page shows a styled placeholder with a link to
your Instagram profile instead of a broken embed.

**v2 (not built yet, by design):** replacing the SnapWidget iframe with a
Zapier-driven sync (Instagram Business account → Zap → own data store → our
own styled grid) is planned but out of scope for this version. See the
comment in `components/InstagramEmbed.tsx`.

## Editing site text

Business name, tagline, bio copy, Instagram handle, and contact email all
live in `lib/site-config.ts`.

## Deploying

Any Next.js host works (Vercel, Netlify, etc.). Remember to set
`NEXT_PUBLIC_SNAPWIDGET_URL` in the host's environment variables too — it
won't carry over from your local `.env.local`.
