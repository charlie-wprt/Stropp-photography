import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = { title: "Info" };

export default function InfoPage() {
  return (
    <div className="gutter pt-20 sm:pt-24">
      <h1 className="display">Info</h1>

      <div className="rule lede mt-12 max-w-[44ch] space-y-3 border-t pt-6 sm:mt-20">
        <p>
          Contact me at{" "}
          <a href={`mailto:${siteConfig.contactEmail}`} className="underline underline-offset-4">
            {siteConfig.contactEmail}
          </a>
          .
        </p>
        <p>
          Instagram:{" "}
          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-4"
          >
            {siteConfig.instagramHandle}
          </a>
        </p>
      </div>
    </div>
  );
}
