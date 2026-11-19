import type { Metadata } from "next";
import { getArchive } from "@/lib/photos.server";
import { LightboxProvider } from "@/components/Lightbox";
import Plate from "@/components/Plate";

export const metadata: Metadata = { title: "Index" };

/**
 * A contact sheet of everything in public/photos, grouped by series. Photos
 * added with scripts/add-photos.mjs show up here before they're placed in
 * the curated Work sequence.
 */
export default async function ArchivePage() {
  const groups = await getArchive();
  const all = groups.flatMap((g) => g.photos);
  const total = all.length;

  return (
    <LightboxProvider photos={all}>
      <div className="gutter pt-20 sm:pt-24">
        <div className="spread items-end">
          <h1 className="col-span-12 font-serif text-[clamp(44px,8vw,120px)] leading-[0.9] md:col-span-8">
            Index
          </h1>
          <p className="label col-span-12 text-muted md:col-span-4 md:text-right">
            {total} photographs · {groups.length} series
          </p>
        </div>

        {groups.map((g) => (
          <section key={g.slug} className="mt-16 sm:mt-24" aria-label={g.title}>
            <div className="rule label mb-5 flex items-baseline justify-between border-t pt-3">
              <span>{g.title}</span>
              <span className="text-muted tabular-nums">{g.photos.length}</span>
            </div>
            <ul className="grid grid-cols-3 items-end gap-x-3 gap-y-6 sm:grid-cols-5 sm:gap-x-5 lg:grid-cols-8">
              {g.photos.map((photo) => (
                <li key={photo.file}>
                  <Plate
                    photo={photo}
                    sizes="(max-width: 640px) 33vw, (max-width: 1024px) 20vw, 12vw"
                    maxVh={0}
                    hideCaption
                  />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </LightboxProvider>
  );
}
