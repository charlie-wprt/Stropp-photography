import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import ExternalLink from "@/components/ExternalLink";

const hit = "-my-1 inline-block py-1";

export default function SiteFooter() {
  return (
    <footer className="gutter mt-[var(--row-gap)] pb-6">
      <div className="spread rule border-t pt-4">
        <p className="label col-span-12 text-muted sm:col-span-4">
          © {new Date().getFullYear()} {siteConfig.ownerName}. All rights reserved.
        </p>
        <a
          href={`mailto:${siteConfig.contactEmail}`}
          className={`label col-span-12 hover:underline sm:col-span-4 ${hit} justify-self-start`}
        >
          {siteConfig.contactEmail}
        </a>
        <div className="label col-span-12 flex justify-between sm:col-span-4">
          <ExternalLink href={siteConfig.instagramUrl} className={`hover:underline ${hit}`}>
            Instagram {siteConfig.instagramHandle}
          </ExternalLink>
          <a href="#top" className={`text-muted hover:text-ink ${hit}`}>
            Top <span aria-hidden="true">↑</span>
          </a>
        </div>
        <nav aria-label="Legal" className="label col-span-12 flex flex-wrap gap-x-6 text-muted">
          <Link href="/legal" className={`hover:text-ink hover:underline ${hit}`}>
            Terms &amp; privacy
          </Link>
          <Link href="/accessibility" className={`hover:text-ink hover:underline ${hit}`}>
            Accessibility
          </Link>
        </nav>
      </div>
    </footer>
  );
}
