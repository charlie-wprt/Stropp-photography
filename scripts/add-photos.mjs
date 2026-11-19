#!/usr/bin/env node
/**
 * Copy photos into the site, web-sized.
 *
 *   node scripts/add-photos.mjs <series-slug> <file-or-folder>... [--rotate=90|180|270]
 *
 * Each image is auto-oriented, resized so its long edge is at most 2400px,
 * re-encoded as a progressive JPEG and stripped of all metadata (camera
 * serials, GPS, etc.), then written to public/photos/<series-slug>/.
 *
 * After adding, reference the files from lib/curation.ts to place them in the
 * Work sequence. Anything in public/photos that isn't curated still shows up
 * on the Index page.
 */
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const LONG_EDGE = 2400;
const QUALITY = 82;
const IMAGE_RE = /\.(jpe?g|png|webp|tiff?)$/i;

const args = process.argv.slice(2);
const rotateArg = args.find((a) => a.startsWith("--rotate="));
const rotate = rotateArg ? Number(rotateArg.split("=")[1]) : 0;
const [slug, ...inputs] = args.filter((a) => !a.startsWith("--"));

if (!slug || inputs.length === 0 || !/^[a-z0-9-]+$/.test(slug)) {
  console.error(
    "Usage: node scripts/add-photos.mjs <series-slug> <file-or-folder>... [--rotate=90]\n" +
      "series-slug must be lowercase letters, numbers and dashes."
  );
  process.exit(1);
}

async function expand(input) {
  const stat = await fs.stat(input);
  if (!stat.isDirectory()) return [input];
  const names = await fs.readdir(input);
  return names.filter((n) => IMAGE_RE.test(n)).map((n) => path.join(input, n));
}

const files = (await Promise.all(inputs.map(expand))).flat();
const outDir = path.join(process.cwd(), "public", "photos", slug);
await fs.mkdir(outDir, { recursive: true });

for (const file of files) {
  const base = path.basename(file).replace(/\.[^.]+$/, "").toLowerCase();
  const outPath = path.join(outDir, `${base.replace(/[^a-z0-9-]+/g, "-")}.jpg`);

  let pipeline = sharp(file, { failOn: "none" }).rotate();
  if (rotate) pipeline = pipeline.rotate(rotate);

  const info = await pipeline
    .resize({
      width: LONG_EDGE,
      height: LONG_EDGE,
      fit: "inside",
      withoutEnlargement: true,
    })
    .jpeg({ quality: QUALITY, progressive: true, mozjpeg: true })
    .toFile(outPath);

  console.log(
    `${path.relative(process.cwd(), outPath)}  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)}KB`
  );
}
