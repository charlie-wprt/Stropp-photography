import { siteConfig } from "@/lib/site-config";

export default function SiteFooter() {
  return (
    <footer className="gutter mt-[var(--row-gap)] pb-6">
      <div className="spread rule border-t pt-4">
        <p className="label col-span-12 text-muted sm:col-span-4">
          © {new Date().getFullYear()} {siteConfig.businessName}
        </p>
        <a
          href={`mailto:${siteConfig.contactEmail}`}
          className="label col-span-12 hover:underline sm:col-span-4"
        >
          {siteConfig.contactEmail}
        </a>
        <div className="label col-span-12 flex justify-between sm:col-span-4">
          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="hover:underline"
          >
            Instagram {siteConfig.instagramHandle}
          </a>
          <a href="#top" className="text-muted hover:text-ink">
            Top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
