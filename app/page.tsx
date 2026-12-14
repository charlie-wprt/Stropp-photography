import Link from "next/link";
import { getCuratedWork } from "@/lib/photos.server";
import { siteConfig } from "@/lib/site-config";
import { LightboxProvider } from "@/components/Lightbox";
import Plate from "@/components/Plate";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * The opening page: the name, the sailing photograph and a contents list
 * that opens the book (the Work page) at each story.
 */
export default async function HomePage() {
  const { opening, series } = await getCuratedWork();

  const contents = series.map((s, i) => ({
    slug: s.slug,
    title: s.title,
    numeral: ROMAN[i],
    start: s.start,
    end: s.end,
  }));

  const contentsList = (
    <>
      <p className="label mb-3 text-muted">Contents</p>
      <ol className="rule border-t">
        {contents.map((c) => (
          <li key={c.slug} className="rule border-b">
            <Link
              href={`/work?story=${c.slug}`}
              className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-3 py-2.5"
            >
              <span className="label text-muted">{c.numeral}</span>
              <span className="label leading-none group-hover:underline">{c.title}</span>
              <span className="label text-muted tabular-nums">
                <span className="sr-only">Photographs </span>
                {pad(c.start)}–{pad(c.end)}
              </span>
            </Link>
          </li>
        ))}
      </ol>
      <Link href="/work" className="label mt-6 inline-block border-b border-ink pb-0.5">
        Open the book <span aria-hidden="true">→</span>
      </Link>
    </>
  );

  return (
    <LightboxProvider photos={[opening]}>
      <section className="gutter spread min-h-svh pt-20 sm:pt-24">
        <div className="col-span-12 flex flex-col justify-between gap-12 md:col-span-5 md:min-h-[84svh]">
          <div>
            <h1 className="display">{siteConfig.businessName}</h1>
            <p className="label mt-5 text-muted">Digital &amp; film</p>
          </div>
          <nav aria-label="Contents" className="hidden md:block">
            {contentsList}
          </nav>
        </div>

        <Plate
          photo={opening}
          number={1}
          sizes="(max-width: 768px) 100vw, 50vw"
          maxVh={84}
          preload
          className="col-span-12 justify-self-end md:col-span-6 md:col-start-7"
        />

        <nav aria-label="Contents" className="col-span-12 mt-6 md:hidden">
          {contentsList}
        </nav>
      </section>
    </LightboxProvider>
  );
}
