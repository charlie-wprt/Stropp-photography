import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export default function SiteFooter() {
  return (
    <footer className="border-t hairline">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-3 px-5 py-10 text-center sm:flex-row sm:justify-between sm:text-left">
        <p className="font-serif text-base text-navy">
          {siteConfig.businessName}
        </p>
        <div className="flex items-center gap-5 text-sm uppercase tracking-[0.14em] text-navy-soft/70">
          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="hover:text-navy"
          >
            {siteConfig.instagramHandle}
          </a>
          <Link href="/contact" className="hover:text-navy">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
