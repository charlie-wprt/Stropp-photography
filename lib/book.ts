import type { Photo, ResolvedSeries } from "@/lib/photos.server";

/**
 * Turns the curated Work sequence (lib/curation.ts) into the spreads of a
 * photo book. The edit stays in one place; this only decides pagination:
 *
 * - each series opens on its full-bleed opener, then a title page on the left
 * - every other photo is set two to a page, in sequence: portraits side by
 *   side, landscapes (or a mix) stacked, each with its own caption
 * - a typology grid takes a spread, six frames per page
 * - an unfilled left page before an across-spread or a new series is left
 *   blank, the way books do
 */

export type PagePhoto = { photo: Photo; number: number };

export type PageContent =
  | { kind: "blank" }
  | { kind: "intro"; text: string }
  | { kind: "contents"; entries: ContentsEntry[] }
  | { kind: "title"; numeral: string; title: string; meta: string; note?: string }
  | {
      kind: "photos";
      items: PagePhoto[];
      /** side: two portraits next to each other; stack: one above the other. */
      layout: "single" | "side" | "stack";
      /** Offset the pair vertically on alternate pages for rhythm. */
      stagger: boolean;
    }
  | { kind: "grid"; photos: Photo[]; start: number; caption?: string }
  | { kind: "colophon" };

export type ContentsEntry = {
  slug: string;
  numeral: string;
  title: string;
  page: number;
  spread: number;
};

export type Spread =
  | { kind: "cover"; photo: Photo }
  | {
      kind: "pages";
      left: PageContent;
      right: PageContent;
      series?: string;
      leftPage: number;
      rightPage: number;
    }
  | {
      kind: "across";
      photo: Photo;
      number: number;
      bleed: boolean;
      series?: string;
      leftPage: number;
      rightPage: number;
    };

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

export function buildBook(
  work: { opening: Photo; series: ResolvedSeries[] },
  intro: string
): Spread[] {
  const spreads: Spread[] = [{ kind: "cover", photo: work.opening }];
  const entries: ContentsEntry[] = [];

  // Spread i (from 1) carries pages 2i and 2i+1, like a book whose first
  // printed page is a right-hand page.
  const nextLeftPage = () => spreads.length * 2;

  spreads.push({
    kind: "pages",
    left: { kind: "intro", text: intro },
    right: { kind: "contents", entries },
    leftPage: 2,
    rightPage: 3,
  });

  let pending: PageContent | null = null;
  let pageCount = 0;
  let current: string | undefined;

  const pushPages = (left: PageContent, right: PageContent) => {
    const leftPage = nextLeftPage();
    spreads.push({ kind: "pages", left, right, series: current, leftPage, rightPage: leftPage + 1 });
  };
  const addPage = (content: PageContent) => {
    if (pending) {
      pushPages(pending, content);
      pending = null;
    } else {
      pending = content;
    }
  };
  const flush = () => {
    if (pending) {
      pushPages(pending, { kind: "blank" });
      pending = null;
    }
  };
  const addAcross = (photo: Photo, number: number, bleed: boolean) => {
    flush();
    const leftPage = nextLeftPage();
    spreads.push({ kind: "across", photo, number, bleed, series: current, leftPage, rightPage: leftPage + 1 });
  };

  work.series.forEach((s, si) => {
    flush();
    current = s.title;
    const numeral = ROMAN[si] ?? String(si + 1);
    entries.push({ slug: s.slug, numeral, title: s.title, page: nextLeftPage(), spread: spreads.length });
    // A story opens on its full-bleed photo, then the title page faces
    // the first plate.
    addAcross(s.opener, s.start, true);
    addPage({ kind: "title", numeral, title: s.title, meta: s.meta, note: s.note });

    // Two photos to a page, in edit order. A grid interrupts the run.
    let queue: PagePhoto[] = [];
    const flushQueue = () => {
      for (let i = 0; i < queue.length; i += 2) {
        const items = queue.slice(i, i + 2);
        const portrait = (p: PagePhoto) => p.photo.height > p.photo.width;
        const layout =
          items.length === 1 ? "single" : items.every(portrait) ? "side" : "stack";
        addPage({ kind: "photos", items, layout, stagger: pageCount++ % 2 === 1 });
      }
      queue = [];
    };

    for (const row of s.rows) {
      switch (row.kind) {
        case "full":
        case "single":
          queue.push({ photo: row.photo, number: row.start });
          break;
        case "pair":
          queue.push(
            { photo: row.photos[0], number: row.start },
            { photo: row.photos[1], number: row.start + 1 }
          );
          break;
        case "grid": {
          flushQueue();
          flush();
          for (let i = 0; i < row.photos.length; i += 6) {
            const last = i + 6 >= row.photos.length;
            addPage({
              kind: "grid",
              photos: row.photos.slice(i, i + 6),
              start: row.start + i,
              caption: last ? row.caption : undefined,
            });
          }
          break;
        }
      }
    }
    flushQueue();
  });

  current = undefined;
  addPage({ kind: "colophon" });
  flush();
  return spreads;
}
