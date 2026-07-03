import type { Metadata } from "next";
import { getAllPhotos } from "@/lib/photos.server";
import WorkGallery from "@/components/WorkGallery";

export const metadata: Metadata = { title: "Work — Charles Stropp Photography" };

// Re-reads public/images/film and public/images/digital on every request —
// drop a new export into either folder and refresh the page to see it here,
// no code changes or rebuild needed.
export const dynamic = "force-dynamic";

export default async function WorkPage() {
  const { film, digital } = await getAllPhotos();

  return (
    <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
      <h1 className="font-serif text-4xl text-navy sm:text-5xl">Work</h1>
      <p className="mt-3 max-w-lg text-navy-soft/90">
        A running record — film scans and digital coverage, side by side.
      </p>

      <div className="mt-10">
        <WorkGallery filmPhotos={film} digitalPhotos={digital} />
      </div>
    </div>
  );
}
