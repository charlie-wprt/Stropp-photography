"use client";

import { useSearchParams } from "next/navigation";
import type { Spread } from "@/lib/book";
import Book from "@/components/Book";

/**
 * Opens the book at `?story=<slug>` (used by the home page contents). The
 * query is read in the browser so the Work page itself stays prerendered.
 */
export default function BookAtStory({ spreads }: { spreads: Spread[] }) {
  const story = useSearchParams().get("story");
  const contents = spreads[1];
  const initialSpread =
    story && contents?.kind === "pages" && contents.right.kind === "contents"
      ? (contents.right.entries.find((e) => e.slug === story)?.spread ?? 0)
      : 0;

  // Key on the spread so following a different story link reopens the book there.
  return <Book key={initialSpread} spreads={spreads} initialSpread={initialSpread} />;
}
