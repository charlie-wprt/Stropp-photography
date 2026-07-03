"use client";

import Image from "next/image";
import { useState } from "react";
import type { Photo } from "@/lib/photos.server";
import Lightbox from "@/components/Lightbox";

type PhotoGridProps = {
  photos: Photo[];
  emptyMessage: string;
};

export default function PhotoGrid({ photos, emptyMessage }: PhotoGridProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (photos.length === 0) {
    return (
      <div className="border hairline px-6 py-16 text-center">
        <p className="font-serif text-lg text-navy-soft/80">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <>
      <div className="columns-2 gap-3 sm:gap-4 md:columns-3">
        {photos.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setOpenIndex(i)}
            className="mb-3 block w-full break-inside-avoid sm:mb-4"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="h-auto w-full object-cover transition-opacity hover:opacity-90"
              loading={i < 6 ? "eager" : "lazy"}
            />
          </button>
        ))}
      </div>

      {openIndex !== null && (
        <Lightbox
          photos={photos}
          index={openIndex}
          onClose={() => setOpenIndex(null)}
          onNavigate={setOpenIndex}
        />
      )}
    </>
  );
}
