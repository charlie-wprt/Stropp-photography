"use client";

import Image from "next/image";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { Photo } from "@/lib/photos.server";

type LightboxContextValue = { open: (file: string) => void };

const LightboxContext = createContext<LightboxContextValue>({ open: () => {} });

export function useLightbox() {
  return useContext(LightboxContext);
}

/**
 * Holds the ordered list of photos on the page and opens any of them in a
 * full-screen viewer. Click the left/right half (or use arrow keys) to step
 * through; Esc or "Close" to leave.
 */
export function LightboxProvider({
  photos,
  children,
}: {
  photos: Photo[];
  children: React.ReactNode;
}) {
  const [index, setIndex] = useState<number | null>(null);
  // Whatever opened the viewer gets focus back when it closes (WCAG 2.4.3).
  const opener = useRef<HTMLElement | null>(null);

  const open = useCallback(
    (file: string) => {
      const i = photos.findIndex((p) => p.file === file);
      if (i === -1) return;
      opener.current = document.activeElement as HTMLElement | null;
      setIndex(i);
    },
    [photos]
  );
  const close = useCallback(() => {
    setIndex(null);
    opener.current?.focus();
  }, []);

  const value = useMemo(() => ({ open }), [open]);

  return (
    <LightboxContext.Provider value={value}>
      {children}
      {index !== null && (
        <Viewer
          photos={photos}
          index={index}
          onNavigate={setIndex}
          onClose={close}
        />
      )}
    </LightboxContext.Provider>
  );
}

function Viewer({
  photos,
  index,
  onNavigate,
  onClose,
}: {
  photos: Photo[];
  index: number;
  onNavigate: (i: number) => void;
  onClose: () => void;
}) {
  const photo = photos[index];
  const next = useCallback(
    () => onNavigate((index + 1) % photos.length),
    [index, photos.length, onNavigate]
  );
  const prev = useCallback(
    () => onNavigate((index - 1 + photos.length) % photos.length),
    [index, photos.length, onNavigate]
  );

  const dialog = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
      // Keep Tab focus inside the dialog while it is open (WCAG 2.4.3).
      if (e.key === "Tab" && dialog.current) {
        const items = dialog.current.querySelectorAll<HTMLElement>("button");
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    window.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [next, prev, onClose]);


  if (!photo) return null;

  return (
    <div
      ref={dialog}
      role="dialog"
      aria-modal="true"
      aria-label={photo.caption ?? photo.alt}
      className="gutter fixed inset-0 z-[100] flex flex-col bg-paper text-ink"
    >
      <div className="flex items-baseline justify-between pt-4 pb-3 sm:pt-5">
        <span className="label text-muted" aria-live="polite">
          <span className="sr-only">Photo </span>
          {String(index + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
        </span>
        <button type="button" onClick={onClose} className="label -my-1.5 py-1.5 hover:underline" autoFocus>
          Close
        </button>
      </div>

      <div className="relative min-h-0 flex-1">
        <Image
          key={photo.src}
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="100vw"
          className="object-contain"
          preload
        />
        <button
          type="button"
          aria-label="Previous photo"
          onClick={prev}
          className="absolute inset-y-0 left-0 w-1/2 cursor-w-resize"
        />
        <button
          type="button"
          aria-label="Next photo"
          onClick={next}
          className="absolute inset-y-0 right-0 w-1/2 cursor-e-resize"
        />
      </div>

      <div className="label flex items-baseline justify-between gap-6 pt-3 pb-4">
        <span>{photo.caption ?? ""}</span>
        <span className="hidden text-muted sm:inline" aria-hidden="true">← → to browse · Esc to close</span>
      </div>
    </div>
  );
}
