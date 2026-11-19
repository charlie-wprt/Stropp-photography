"use client";

import Image from "next/image";
import type { Photo } from "@/lib/photos.server";
import { useLightbox } from "@/components/Lightbox";

type PlateProps = {
  photo: Photo;
  /** Plate number shown in the caption, e.g. 7 → "07". */
  number?: number;
  /** `sizes` hint for next/image; match it to the column span. */
  sizes: string;
  /** Cap height to this fraction of the viewport (0 = no cap). */
  maxVh?: number;
  className?: string;
  preload?: boolean;
  hideCaption?: boolean;
};

/**
 * One photograph with a small mono caption beneath. The figure's max-width
 * is derived from the photo's aspect ratio so a tall portrait never grows
 * taller than the viewport — it narrows instead and keeps its alignment.
 */
export default function Plate({
  photo,
  number,
  sizes,
  maxVh = 86,
  className = "",
  preload = false,
  hideCaption = false,
}: PlateProps) {
  const { open } = useLightbox();
  const ratio = photo.width / photo.height;

  return (
    <figure
      className={`w-full ${className}`}
      style={maxVh ? { maxWidth: `calc(${maxVh}svh * ${ratio.toFixed(4)})` } : undefined}
    >
      <button
        type="button"
        onClick={() => open(photo.file)}
        className="block w-full cursor-zoom-in bg-[#e4e1da]"
        aria-label={`View larger: ${photo.caption ?? photo.alt}`}
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          sizes={sizes}
          preload={preload}
          loading={preload ? "eager" : "lazy"}
          className="block h-auto w-full"
        />
      </button>
      {!hideCaption && (number !== undefined || photo.caption) && (
        <figcaption className="label mt-2.5 flex gap-4">
          {number !== undefined && (
            <span className="text-muted tabular-nums">
              {String(number).padStart(2, "0")}
            </span>
          )}
          {photo.caption && <span>{photo.caption}</span>}
        </figcaption>
      )}
    </figure>
  );
}
