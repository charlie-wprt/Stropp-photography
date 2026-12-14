"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/site-config";

/**
 * Fixed, hairline-thin header. White text with mix-blend-difference reads
 * dark on paper and light over photos, so it never needs a background bar.
 */
export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="gutter pointer-events-none fixed inset-x-0 top-0 z-50 flex items-baseline justify-between pt-4 pb-3 text-white mix-blend-difference sm:pt-5">
      <Link href="/" className="label pointer-events-auto -my-1.5 inline-block py-1.5">
        {siteConfig.businessName}
      </Link>
      <nav aria-label="Main" className="pointer-events-auto flex gap-5 sm:gap-8">
        {siteConfig.navLinks.map((link) => {
          const active = pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={`label -my-1.5 inline-block py-1.5 underline-offset-4 ${
                active ? "underline" : "hover:underline"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
