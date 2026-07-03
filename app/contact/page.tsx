import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import InstagramEmbed from "@/components/InstagramEmbed";

export const metadata: Metadata = { title: "Contact — Charles Stropp Photography" };

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
      <h1 className="font-serif text-4xl text-navy sm:text-5xl">Contact</h1>
      <p className="mt-3 max-w-lg text-navy-soft/90">
        Booking an event or just want to say hi — Instagram DM is fastest.
      </p>

      <div className="mt-8 flex flex-wrap gap-4">
        <a
          href={siteConfig.instagramUrl}
          target="_blank"
          rel="noreferrer"
          className="border border-navy px-5 py-2.5 text-sm uppercase tracking-[0.14em] text-navy hover:bg-navy hover:text-cream transition-colors"
        >
          Message on Instagram
        </a>
        <a
          href={`mailto:${siteConfig.contactEmail}`}
          className="border hairline px-5 py-2.5 text-sm uppercase tracking-[0.14em] text-navy-soft/80 hover:text-navy"
        >
          {siteConfig.contactEmail}
        </a>
      </div>

      <div className="mt-16">
        <h2 className="mb-5 font-serif text-2xl text-navy">
          {siteConfig.instagramHandle}
        </h2>
        <InstagramEmbed />
      </div>
    </div>
  );
}
