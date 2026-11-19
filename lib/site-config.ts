export const siteConfig = {
  businessName: "Stropp Photography",
  shortName: "Stropp",
  tagline:
    "Sports, sailing, graduations and film — photographed from the sideline, the dock and the back row.",
  instagramHandle: "@charliestropp",
  instagramUrl: "https://www.instagram.com/charliestropp",
  contactEmail: "charliestropp@gmail.com",
  bio: [
    "I'm a high school photographer shooting on both film and digital.",
    "Most of my work happens at events — senior nights, regattas, graduation — anywhere there's a moment worth keeping. I like the contrast of shooting fast digital coverage alongside slower, deliberate film frames of the same season.",
  ],
  availableFor: ["Sports", "Regattas", "Graduations & prom", "Portraits"],
  navLinks: [
    { href: "/", label: "Work" },
    { href: "/archive", label: "Index" },
    { href: "/info", label: "Info" },
  ],
} as const;
