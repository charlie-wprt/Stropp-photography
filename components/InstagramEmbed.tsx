import { siteConfig } from "@/lib/site-config";

// v1: live Instagram grid via a free embed widget (SnapWidget, or Instagram's
// own embed for a single post). Set NEXT_PUBLIC_SNAPWIDGET_URL in .env.local
// to your SnapWidget embed src (see snapwidget.com -> "Embed Instagram" ->
// pick a grid layout for @charliestropp -> copy the iframe `src` value).
//
// v2 (planned, not built yet): swap this for a Zapier-driven sync — e.g. a
// Zap that watches the Instagram Business account for new posts and writes
// them into a small JSON/Airtable feed our own grid component reads. That
// would remove the third-party widget entirely and let us style posts to
// match the site. Deliberately deferred per project scope.
export default function InstagramEmbed() {
  const snapWidgetUrl = process.env.NEXT_PUBLIC_SNAPWIDGET_URL;

  if (!snapWidgetUrl) {
    return (
      <div className="border hairline px-6 py-14 text-center">
        <p className="font-serif text-lg text-navy">
          Instagram feed embed not configured yet
        </p>
        <p className="mx-auto mt-3 max-w-md text-sm text-navy-soft/80">
          Sign up at snapwidget.com, create a free grid widget for{" "}
          {siteConfig.instagramHandle}, then set{" "}
          <code className="text-xs">NEXT_PUBLIC_SNAPWIDGET_URL</code> in{" "}
          <code className="text-xs">.env.local</code> to the widget&apos;s
          embed URL.
        </p>
        <a
          href={siteConfig.instagramUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-block text-sm uppercase tracking-[0.14em] text-navy border-b border-khaki pb-1"
        >
          View {siteConfig.instagramHandle} on Instagram
        </a>
      </div>
    );
  }

  return (
    <iframe
      src={snapWidgetUrl}
      // SnapWidget's grid is designed for a 765x510 box and reflows into an
      // odd captioned layout if stretched wider than that internally, so we
      // cap it at its native width and only shrink (never grow) past it.
      className="block aspect-[765/510] w-full max-w-[765px] border-0"
      scrolling="no"
      title={`${siteConfig.instagramHandle} Instagram feed`}
      loading="lazy"
    />
  );
}
