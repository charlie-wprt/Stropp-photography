import { getCuratedWork } from "@/lib/photos.server";
import { siteConfig } from "@/lib/site-config";
import { LightboxProvider } from "@/components/Lightbox";
import Plate from "@/components/Plate";
import Sequence from "@/components/Sequence";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
const pad = (n: number) => String(n).padStart(2, "0");

export default async function WorkPage() {
  const { opening, series } = await getCuratedWork();

  const contents = series.map((s, i) => ({
    slug: s.slug,
    title: s.title,
    numeral: ROMAN[i],
    start: s.start,
    end: s.end,
  }));

  const allPhotos = [
    opening,
    ...series.flatMap((s) =>
      s.rows.flatMap((r) =>
        r.kind === "pair" || r.kind === "grid" ? r.photos : [r.photo]
      )
    ),
  ];

  return (
    <LightboxProvider photos={allPhotos}>
      <section className="gutter spread min-h-svh pt-20 sm:pt-24">
        <div className="col-span-12 flex flex-col justify-between gap-12 md:col-span-5 md:min-h-[84svh]">
          <h1 className="max-w-[16ch] font-serif text-[clamp(34px,4.4vw,64px)] leading-[1.02] tracking-[-0.01em]">
            {siteConfig.tagline}
          </h1>

          <nav aria-label="Contents" className="hidden md:block">
            <p className="label mb-3 text-muted">Contents</p>
            <ol className="rule border-t">
              {contents.map((c) => (
                <li key={c.slug} className="rule border-b">
                  <a
                    href={`#${c.slug}`}
                    className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-3 py-2"
                  >
                    <span className="label text-muted">{c.numeral}</span>
                    <span className="font-serif text-[22px] leading-none group-hover:italic">
                      {c.title}
                    </span>
                    <span className="label text-muted tabular-nums">
                      {pad(c.start)}–{pad(c.end)}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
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
          <p className="label mb-3 text-muted">Contents</p>
          <ol className="rule border-t">
            {contents.map((c) => (
              <li key={c.slug} className="rule border-b">
                <a
                  href={`#${c.slug}`}
                  className="grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-3 py-2.5"
                >
                  <span className="label text-muted">{c.numeral}</span>
                  <span className="font-serif text-[22px] leading-none">{c.title}</span>
                  <span className="label text-muted tabular-nums">
                    {pad(c.start)}–{pad(c.end)}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </section>

      <Sequence series={series} />
    </LightboxProvider>
  );
}
