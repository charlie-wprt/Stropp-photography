import fs from "fs/promises";
import path from "path";
import sharp from "sharp";

export type PhotoCategory = "film" | "digital";

export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: string;
  category: PhotoCategory;
  mtimeMs: number;
};

const ALLOWED_EXTENSIONS = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".avif",
]);

// Dimension reads are cached per file (keyed by path + mtime + size) so a
// folder of a few hundred photos doesn't get re-decoded by sharp on every
// single request — only files that are new or changed since the last read.
const dimensionCache = new Map<string, { width: number; height: number }>();

function filenameToAlt(filename: string): string {
  const withoutExt = filename.replace(/\.[^.]+$/, "");
  const words = withoutExt.replace(/[-_]+/g, " ").trim();
  return words.length > 0 ? words : "Photograph";
}

async function readDimensions(
  filePath: string,
  cacheKey: string
): Promise<{ width: number; height: number }> {
  const cached = dimensionCache.get(cacheKey);
  if (cached) return cached;

  const metadata = await sharp(filePath).metadata();
  const dims = {
    width: metadata.width ?? 1200,
    height: metadata.height ?? 800,
  };
  dimensionCache.set(cacheKey, dims);
  return dims;
}

export async function getPhotos(category: PhotoCategory): Promise<Photo[]> {
  const dir = path.join(process.cwd(), "public", "images", category);

  let entries: string[];
  try {
    entries = await fs.readdir(dir);
  } catch {
    // Folder doesn't exist yet — treat as empty rather than erroring, since
    // it's normal for a fresh checkout before any photos are dropped in.
    return [];
  }

  const imageFiles = entries.filter((name) =>
    ALLOWED_EXTENSIONS.has(path.extname(name).toLowerCase())
  );

  const photos = await Promise.all(
    imageFiles.map(async (filename) => {
      const filePath = path.join(dir, filename);
      const stat = await fs.stat(filePath);
      const cacheKey = `${filePath}:${stat.mtimeMs}:${stat.size}`;

      try {
        const { width, height } = await readDimensions(filePath, cacheKey);
        return {
          src: `/images/${category}/${filename}`,
          width,
          height,
          alt: filenameToAlt(filename),
          category,
          mtimeMs: stat.mtimeMs,
        } satisfies Photo;
      } catch {
        // Skip files that aren't actually readable images (e.g. a stray
        // non-image file with an image-like extension).
        return null;
      }
    })
  );

  return photos
    .filter((p): p is Photo => p !== null)
    .sort((a, b) => b.mtimeMs - a.mtimeMs);
}

export async function getAllPhotos(): Promise<{
  film: Photo[];
  digital: Photo[];
}> {
  const [film, digital] = await Promise.all([
    getPhotos("film"),
    getPhotos("digital"),
  ]);
  return { film, digital };
}
