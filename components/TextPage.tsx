import { siteConfig } from "@/lib/site-config";

/** Plain reading page (Terms & privacy, Accessibility) in the site's type. */
export default function TextPage({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="gutter pt-20 sm:pt-24">
      <h1 className="display">{title}</h1>
      <p className="label mt-5 text-muted">Last updated {siteConfig.policiesUpdated}</p>
      <div className="rule lede mt-12 max-w-[62ch] border-t pt-6 sm:mt-20">{children}</div>
    </div>
  );
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10 space-y-3 first:mt-0">
      <h2 className="label">{title}</h2>
      {children}
    </section>
  );
}

export function Email() {
  return (
    <a href={`mailto:${siteConfig.contactEmail}`} className="underline underline-offset-4">
      {siteConfig.contactEmail}
    </a>
  );
}
