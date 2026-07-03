import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = { title: "About — Charles Stropp Photography" };

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
      <h1 className="font-serif text-4xl text-navy sm:text-5xl">About</h1>

      <div className="mt-8 space-y-5 text-lg leading-relaxed text-navy-soft/90">
        {siteConfig.bio.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>

      <dl className="mt-12 grid grid-cols-1 gap-6 border-t hairline pt-8 sm:grid-cols-3">
        <div>
          <dt className="text-xs uppercase tracking-[0.14em] text-khaki-deep">
            Camera
          </dt>
          <dd className="mt-1 font-serif text-lg text-navy">
            Canon 5D Mark IV
          </dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-[0.14em] text-khaki-deep">
            Formats
          </dt>
          <dd className="mt-1 font-serif text-lg text-navy">Film &amp; Digital</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-[0.14em] text-khaki-deep">
            Usually found at
          </dt>
          <dd className="mt-1 font-serif text-lg text-navy">
            Prom, lacrosse, graduation
          </dd>
        </div>
      </dl>
    </div>
  );
}
