"use client";

import { useState } from "react";
import type { Photo } from "@/lib/photos.server";
import PhotoGrid from "@/components/PhotoGrid";

type WorkGalleryProps = {
  filmPhotos: Photo[];
  digitalPhotos: Photo[];
};

type Category = "film" | "digital";

export default function WorkGallery({
  filmPhotos,
  digitalPhotos,
}: WorkGalleryProps) {
  const [category, setCategory] = useState<Category>("film");

  const tabs: { key: Category; label: string; count: number }[] = [
    { key: "film", label: "Film", count: filmPhotos.length },
    { key: "digital", label: "Digital", count: digitalPhotos.length },
  ];

  const activePhotos = category === "film" ? filmPhotos : digitalPhotos;

  return (
    <div>
      <div className="mb-8 flex items-center gap-8 border-b hairline">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setCategory(tab.key)}
            className={`relative pb-3 text-sm uppercase tracking-[0.14em] transition-colors ${
              category === tab.key
                ? "text-navy"
                : "text-navy-soft/50 hover:text-navy-soft"
            }`}
          >
            {tab.label}
            <span className="ml-2 text-xs text-khaki-deep">{tab.count}</span>
            {category === tab.key && (
              <span className="absolute inset-x-0 -bottom-px h-[2px] bg-khaki" />
            )}
          </button>
        ))}
      </div>

      <PhotoGrid
        photos={activePhotos}
        emptyMessage={
          category === "film"
            ? "No film scans yet — drop images into public/images/film and refresh."
            : "No digital photos yet — drop images into public/images/digital and refresh."
        }
      />
    </div>
  );
}
