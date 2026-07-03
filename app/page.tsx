import Link from "next/link";
import { getAllPhotos } from "@/lib/photos.server";
import { siteConfig } from "@/lib/site-config";
import FeaturedStrip from "@/components/FeaturedStrip";

// Re-reads the image folders on every request so newly dropped-in photos
// show up on a plain browser refresh, with no rebuild step.
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { film, digital } = await getAllPhotos();
  const featured = [...film, ...digital]
    .sort((a, b) => b.mtimeMs - a.mtimeMs)
    .slice(0, 10);

  return (
    <div>
      <section className="mx-auto max-w-5xl px-5 pt-16 pb-10 sm:px-8 sm:pt-24">
        <p className="mb-4 text-xs uppercase tracking-[0.2em] text-khaki-deep">
          {siteConfig.instagramHandle}
        </p>
        <h1 className="max-w-2xl font-serif text-4xl leading-[1.1] text-navy sm:text-6xl">
          {siteConfig.businessName}
        </h1>
        <p className="mt-5 max-w-md text-base text-navy-soft/90 sm:text-lg">
          {siteConfig.tagline}
        </p>
        <div className="mt-8 flex gap-6 text-sm uppercase tracking-[0.14em]">
          <Link href="/work" className="border-b border-navy text-navy pb-1">
            View the work
          </Link>
          <Link
            href="/contact"
            className="border-b border-transparent text-navy-soft/70 pb-1 hover:border-khaki hover:text-navy"
          >
            Get in touch
          </Link>
        </div>
      </section>

      <section className="py-6">
        <FeaturedStrip photos={featured} />
      </section>

      <section className="mx-auto max-w-5xl px-5 py-16 sm:px-8">
        <div className="border-t hairline pt-10">
          <p className="max-w-xl text-navy-soft/90">{siteConfig.bio[0]}</p>
          <Link
            href="/about"
            className="mt-4 inline-block text-sm uppercase tracking-[0.14em] text-navy border-b border-khaki pb-1"
          >
            More about me
          </Link>
        </div>
      </section>
    </div>
  );
}
