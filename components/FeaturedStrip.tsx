import Image from "next/image";
import Link from "next/link";
import type { Photo } from "@/lib/photos.server";

type FeaturedStripProps = {
  photos: Photo[];
};

export default function FeaturedStrip({ photos }: FeaturedStripProps) {
  if (photos.length === 0) {
    return (
      <div className="border hairline px-6 py-16 text-center">
        <p className="font-serif text-lg text-navy-soft/80">
          No photos yet — drop files into{" "}
          <code className="text-sm">public/images/film</code> or{" "}
          <code className="text-sm">public/images/digital</code> and refresh.
        </p>
      </div>
    );
  }

  return (
    <div className="-mx-5 flex gap-3 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:gap-4 sm:px-8">
      {photos.map((photo) => (
        <Link
          key={photo.src}
          href="/work"
          className="relative block h-64 w-48 shrink-0 overflow-hidden sm:h-80 sm:w-60"
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(max-width: 640px) 12rem, 15rem"
            className="object-cover transition-transform duration-300 hover:scale-[1.03]"
          />
        </Link>
      ))}
    </div>
  );
}
