import fs from "fs/promises";
import path from "path";
import sharp from "sharp";
import { opening, series, type PlateRef, type Row } from "@/lib/curation";

export type Photo = {
  /** Path relative to public/photos, e.g. "race-night/mo8a6870.jpg". */
  file: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
  series: string;
};

const PHOTO_ROOT = path.join(process.cwd(), "public", "photos");

// Dimension reads are cached per file (path + mtime + size) so sharp only
// decodes headers for photos that are new or changed since the last render.
const dimensionCache = new Map<string, { width: number; height: number }>();

async function readDimensions(file: string) {
  const abs = path.join(PHOTO_ROOT, file);
  const stat = await fs.stat(abs);
  const key = `${abs}:${stat.mtimeMs}:${stat.size}`;
  const cached = dimensionCache.get(key);
  if (cached) return cached;
  const meta = await sharp(abs).metadata();
  const swap = (meta.orientation ?? 1) >= 5;
  const dims = {
    width: (swap ? meta.height : meta.width) ?? 1600,
    height: (swap ? meta.width : meta.height) ?? 2400,
  };
  dimensionCache.set(key, dims);
  return dims;
}

async function toPhoto(ref: PlateRef, seriesSlug: string): Promise<Photo> {
  const { width, height } = await readDimensions(ref.file);
  return {
    file: ref.file,
    src: `/photos/${ref.file}`,
    width,
    height,
    alt: ref.alt,
    caption: ref.caption,
    series: seriesSlug,
  };
}

type Numbered = { /** Plate number of the row's first photo. */ start: number };

export type ResolvedRow = Numbered &
  (
  | { kind: "full"; photo: Photo }
  | {
      kind: "single";
      photo: Photo;
      at: "left" | "center" | "right" | "wide";
      size: "s" | "m" | "l";
    }
  | { kind: "pair"; photos: [Photo, Photo]; variant: "even" | "stagger" | "lead" }
  | { kind: "grid"; photos: Photo[]; caption?: string }
  );

export type ResolvedSeries = {
  slug: string;
  title: string;
  meta: string;
  note?: string;
  /** First and last plate numbers in this series. */
  start: number;
  end: number;
  /** Full-bleed opening photo; it is the series' first plate. */
  opener: Photo;
  rows: ResolvedRow[];
};

function plateCount(row: Row) {
  if (row.kind === "pair") return 2;
  if (row.kind === "grid") return row.plates.length;
  return 1;
}

type UnnumberedRow = ResolvedRow extends infer R
  ? R extends Numbered
    ? Omit<R, "start">
    : never
  : never;

async function resolveRow(row: Row, slug: string): Promise<UnnumberedRow> {
  switch (row.kind) {
    case "full":
      return { kind: "full", photo: await toPhoto(row.plate, slug) };
    case "single":
      return {
        kind: "single",
        photo: await toPhoto(row.plate, slug),
        at: row.at,
        size: row.size ?? "m",
      };
    case "pair":
      return {
        kind: "pair",
        photos: [
          await toPhoto(row.plates[0], slug),
          await toPhoto(row.plates[1], slug),
        ],
        variant: row.variant ?? "even",
      };
    case "grid":
      return {
        kind: "grid",
        photos: await Promise.all(row.plates.map((p) => toPhoto(p, slug))),
        caption: row.caption,
      };
  }
}

/**
 * The curated Work sequence with real image dimensions and plate numbers
 * attached. The opening image is plate 01; the series run on from 02.
 */
export async function getCuratedWork() {
  const openingPhoto = await toPhoto(opening, opening.file.split("/")[0]);

  let next = 2;
  const numbering = series.map((s) => {
    const seriesStart = next;
    next += 1; // the opener
    const rowStarts = s.rows.map((r) => {
      const start = next;
      next += plateCount(r);
      return start;
    });
    return { seriesStart, seriesEnd: next - 1, rowStarts };
  });

  const resolved: ResolvedSeries[] = await Promise.all(
    series.map(async (s, si) => {
      const { seriesStart, seriesEnd, rowStarts } = numbering[si];
      const rows = await Promise.all(
        s.rows.map(async (r, ri) => ({
          ...(await resolveRow(r, s.slug)),
          start: rowStarts[ri],
        }))
      );
      return {
        slug: s.slug,
        title: s.title,
        meta: s.meta,
        note: s.note,
        opener: await toPhoto(s.opener, s.slug),
        start: seriesStart,
        end: seriesEnd,
        rows: rows as ResolvedRow[],
      };
    })
  );
  return { opening: openingPhoto, series: resolved };
}
