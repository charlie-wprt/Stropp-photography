import type { ResolvedRow, ResolvedSeries } from "@/lib/photos.server";
import Plate from "@/components/Plate";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

// Placement of a single photo on the 12-column grid. On phones, small
// singles keep some asymmetry (9 of 12 columns, pushed left or right);
// everything else runs the full measure.
const SINGLE_SPAN: Record<string, Record<string, string>> = {
  left: {
    s: "col-span-9 md:col-span-4 md:col-start-1",
    m: "col-span-12 md:col-span-6 md:col-start-1",
    l: "col-span-12 md:col-span-8 md:col-start-1",
  },
  center: {
    s: "col-span-9 col-start-3 md:col-span-4 md:col-start-5 justify-self-center",
    m: "col-span-12 md:col-span-6 md:col-start-4 justify-self-center",
    l: "col-span-12 md:col-span-8 md:col-start-3 justify-self-center",
  },
  right: {
    s: "col-span-9 col-start-4 md:col-span-4 md:col-start-9 justify-self-end",
    m: "col-span-12 md:col-span-6 md:col-start-7 justify-self-end",
    l: "col-span-12 md:col-span-8 md:col-start-5 justify-self-end",
  },
};

const SINGLE_SIZES: Record<string, string> = {
  s: "(max-width: 768px) 75vw, 33vw",
  m: "(max-width: 768px) 100vw, 50vw",
  l: "(max-width: 768px) 100vw, 66vw",
};

const PAIR_SPAN: Record<string, [string, string]> = {
  even: [
    "col-span-12 md:col-span-5 md:col-start-2",
    "col-span-12 md:col-span-5 md:col-start-8",
  ],
  stagger: [
    "col-span-12 md:col-span-5 md:col-start-1",
    "col-span-10 col-start-3 md:col-span-4 md:col-start-8 md:mt-[22vw] justify-self-end md:justify-self-start",
  ],
  lead: [
    "col-span-12 md:col-span-7 md:col-start-1",
    "col-span-8 col-start-5 md:col-span-3 md:col-start-10 self-end",
  ],
};

const PAIR_SIZES: Record<string, [string, string]> = {
  even: ["(max-width: 768px) 100vw, 42vw", "(max-width: 768px) 100vw, 42vw"],
  stagger: ["(max-width: 768px) 100vw, 42vw", "(max-width: 768px) 85vw, 33vw"],
  lead: ["(max-width: 768px) 100vw, 58vw", "(max-width: 768px) 66vw, 25vw"],
};

function SeriesRow({ row }: { row: ResolvedRow }) {
  const { start } = row;
  switch (row.kind) {
    case "full":
      return (
        <div className="-mx-[var(--gutter)]">
          <Plate
            photo={row.photo}
            number={start}
            sizes="100vw"
            maxVh={0}
            className="[&_figcaption]:px-[var(--gutter)]"
          />
        </div>
      );

    case "single":
      if (row.at === "wide") {
        return (
          <div className="spread">
            <Plate
              photo={row.photo}
              number={start}
              sizes="100vw"
              className="col-span-12 justify-self-center"
            />
          </div>
        );
      }
      return (
        <div className="spread">
          <Plate
            photo={row.photo}
            number={start}
            sizes={SINGLE_SIZES[row.size]}
            className={SINGLE_SPAN[row.at][row.size]}
          />
        </div>
      );

    case "pair": {
      const [a, b] = PAIR_SPAN[row.variant];
      const [sa, sb] = PAIR_SIZES[row.variant];
      return (
        <div className="spread">
          <Plate photo={row.photos[0]} number={start} sizes={sa} className={a} />
          <Plate photo={row.photos[1]} number={start + 1} sizes={sb} className={b} />
        </div>
      );
    }

    case "grid":
      return (
        <div>
          <div className="grid grid-cols-3 gap-x-[calc(var(--gutter)/2)] gap-y-6 sm:grid-cols-4 lg:grid-cols-6">
            {row.photos.map((photo, i) => (
              <Plate
                key={photo.file}
                photo={photo}
                number={start + i}
                sizes="(max-width: 640px) 33vw, (max-width: 1024px) 25vw, 16vw"
                maxVh={0}
              />
            ))}
          </div>
          {row.caption && (
            <p className="label mt-6 max-w-[48ch] text-muted">{row.caption}</p>
          )}
        </div>
      );
  }
}

const pad = (n: number) => String(n).padStart(2, "0");

export default function Sequence({ series }: { series: ResolvedSeries[] }) {
  return (
    <div className="gutter">
      {series.map((s, si) => {
        const rows = s.rows.map((row) => (
          <div key={row.start} className="mt-[var(--row-gap)] first:mt-[calc(var(--row-gap)*0.6)]">
            <SeriesRow row={row} />
          </div>
        ));

        return (
          <section
            key={s.slug}
            id={s.slug}
            aria-labelledby={`${s.slug}-title`}
            className="mt-[var(--row-gap)] scroll-mt-16"
          >
            <header className="spread rule items-end border-t pt-4">
              <p className="label col-span-2 text-muted md:col-span-1">
                {ROMAN[si] ?? si + 1}
              </p>
              <h2
                id={`${s.slug}-title`}
                className="col-span-10 font-serif text-[clamp(44px,8vw,120px)] leading-[0.9] tracking-[-0.01em] md:col-span-7"
              >
                {s.title}
              </h2>
              <p className="label col-span-10 col-start-3 text-muted md:col-span-4 md:col-start-9 md:text-right">
                {s.meta}
                <br />
                Plates {pad(s.start)}–{pad(s.end)}
              </p>
              {s.note && (
                <p className="col-span-10 col-start-3 max-w-[34ch] text-[clamp(19px,1.7vw,24px)] leading-snug md:col-span-5 md:col-start-2">
                  {s.note}
                </p>
              )}
            </header>
            {rows}
          </section>
        );
      })}
    </div>
  );
}
