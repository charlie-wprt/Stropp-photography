import type { Metadata } from "next";
import { getCuratedWork } from "@/lib/photos.server";
import { buildBook } from "@/lib/book";
import { siteConfig } from "@/lib/site-config";
import Book from "@/components/Book";

export const metadata: Metadata = { title: "Work" };

/**
 * The work, laid out as a photo book you page through. The edit lives in
 * lib/curation.ts; lib/book.ts decides the pagination. `?story=<slug>`
 * opens the book at that story (used by the home page contents).
 */
export default async function WorkPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { story } = await searchParams;
  const work = await getCuratedWork();
  const spreads = buildBook(work, siteConfig.businessName);

  let initialSpread = 0;
  const contents = spreads[1];
  if (typeof story === "string" && contents?.kind === "pages" && contents.right.kind === "contents") {
    initialSpread = contents.right.entries.find((e) => e.slug === story)?.spread ?? 0;
  }

  // Key on the spread so following a different story link reopens the book there.
  return <Book key={initialSpread} spreads={spreads} initialSpread={initialSpread} />;
}
