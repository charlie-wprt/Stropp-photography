import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = { title: "Info" };

export default function InfoPage() {
  return (
    <div className="gutter pt-20 sm:pt-24">
      <div className="spread">
        <h1 className="col-span-12 font-serif text-[clamp(44px,8vw,120px)] leading-[0.9] md:col-span-8">
          Info
        </h1>
      </div>

      <div className="spread rule mt-12 border-t pt-6 sm:mt-20">
        <div className="col-span-12 space-y-6 font-serif text-[clamp(24px,2.6vw,38px)] leading-[1.15] md:col-span-7">
          {siteConfig.bio.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <dl className="col-span-12 grid grid-cols-[7rem_1fr] gap-x-4 gap-y-5 self-start md:col-span-4 md:col-start-9">
          <dt className="label text-muted">Email</dt>
          <dd className="label">
            <a href={`mailto:${siteConfig.contactEmail}`} className="underline underline-offset-4">
              {siteConfig.contactEmail}
            </a>
          </dd>

          <dt className="label text-muted">Instagram</dt>
          <dd className="label">
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4"
            >
              {siteConfig.instagramHandle}
            </a>
          </dd>

          <dt className="label text-muted">Available for</dt>
          <dd className="label">
            <ul>
              {siteConfig.availableFor.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </dd>

          <dt className="label text-muted">Formats</dt>
          <dd className="label">Digital &amp; 35mm film</dd>
        </dl>
      </div>

      <p className="mt-16 max-w-[28ch] font-serif text-[clamp(22px,2vw,28px)] leading-snug sm:mt-24">
        Booking a game, a regatta or a graduation? Instagram DM is fastest —
        or email and I&apos;ll get back to you.
      </p>
    </div>
  );
}
