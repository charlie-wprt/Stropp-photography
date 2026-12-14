import type { Metadata } from "next";
import { Suspense } from "react";
import { getCuratedWork } from "@/lib/photos.server";
import { buildBook } from "@/lib/book";
import { siteConfig } from "@/lib/site-config";
import Book from "@/components/Book";
import BookAtStory from "@/components/BookAtStory";

export const metadata: Metadata = { title: "Work" };

/**
 * The work, laid out as a photo book you page through. The edit lives in
 * lib/curation.ts; lib/book.ts decides the pagination. The page is built
 * once at deploy time (photo sizes are read from public/photos then);
 * `?story=<slug>` is handled in the browser by BookAtStory.
 */
export default async function WorkPage() {
  const work = await getCuratedWork();
  const spreads = buildBook(work, siteConfig.businessName);
  return (
    <>
      <h1 className="sr-only">Work</h1>
      <Suspense fallback={<Book spreads={spreads} />}>
        <BookAtStory spreads={spreads} />
      </Suspense>
    </>
  );
}
