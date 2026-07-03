export const siteConfig = {
  businessName: "Charles Stropp Photography",
  shortName: "Charles Stropp",
  tagline: "Film & digital photography — events, portraits, life as it happens.",
  instagramHandle: "@charliestropp",
  instagramUrl: "https://www.instagram.com/charliestropp",
  // Placeholder contact address — swap for whichever inbox should receive
  // portfolio inquiries.
  contactEmail: "charliestropp@gmail.com",
  bio: [
    "I'm a high school photographer shooting on both film and digital, currently working with a Canon 5D Mark IV.",
    "Most of my work happens at events — prom, lacrosse games, graduation — anywhere there's a moment worth keeping. I like the contrast of shooting fast digital coverage alongside slower, deliberate film frames of the same season.",
  ],
  navLinks: [
    { href: "/", label: "Home" },
    { href: "/work", label: "Work" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
} as const;
