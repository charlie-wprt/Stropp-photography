"use client";

import Image from "next/image";
import { useEffect, useCallback } from "react";
import type { Photo } from "@/lib/photos.server";

type LightboxProps = {
  photos: Photo[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
};

export default function Lightbox({
  photos,
  index,
  onClose,
  onNavigate,
}: LightboxProps) {
  const photo = photos[index];

  const goNext = useCallback(() => {
    onNavigate((index + 1) % photos.length);
  }, [index, photos.length, onNavigate]);

  const goPrev = useCallback(() => {
    onNavigate((index - 1 + photos.length) % photos.length);
  }, [index, photos.length, onNavigate]);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    }
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [goNext, goPrev, onClose]);

  if (!photo) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col bg-navy/95 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-5 py-4 text-cream sm:px-8">
        <span className="text-xs uppercase tracking-[0.14em] text-cream/70">
          {index + 1} / {photos.length}
        </span>
        <button
          type="button"
          aria-label="Close"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          className="text-2xl leading-none text-cream/90 hover:text-cream"
        >
          &times;
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center px-3 pb-4 sm:px-10">
        <button
          type="button"
          aria-label="Previous photo"
          onClick={(e) => {
            e.stopPropagation();
            goPrev();
          }}
          className="absolute left-1 top-1/2 z-10 -translate-y-1/2 px-2 py-4 text-3xl text-cream/70 hover:text-cream sm:left-3"
        >
          &#8249;
        </button>

        <div
          className="relative h-full w-full max-w-4xl"
          onClick={(e) => e.stopPropagation()}
        >
          <Image
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes="100vw"
            className="mx-auto h-full max-h-[80vh] w-auto object-contain"
            priority
          />
        </div>

        <button
          type="button"
          aria-label="Next photo"
          onClick={(e) => {
            e.stopPropagation();
            goNext();
          }}
          className="absolute right-1 top-1/2 z-10 -translate-y-1/2 px-2 py-4 text-3xl text-cream/70 hover:text-cream sm:right-3"
        >
          &#8250;
        </button>
      </div>
    </div>
  );
}
