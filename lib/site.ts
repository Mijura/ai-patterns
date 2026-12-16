export const site = {
  name: "A Pattern Language for AI Agents",
  url: "https://miodragvilotijevic.com",
  title: "A Pattern Language for AI Agents",
  description:
    "A movement of engineers who spot recurring problems in building AI agents and harnesses, and shape solutions others can reuse.",
  twitter: "@Mijuraaa",
  // The person credited as author of the site's pages.
  author: {
    name: "Miodrag Vilotijević",
    url: "https://x.com/Mijuraaa",
    sameAs: [
      "https://jigjoy.ai",
      "https://github.com/Mijura",
      "https://www.linkedin.com/in/miodrag-vilotijevic",
      "https://x.com/Mijuraaa",
    ],
  },
} as const;

// Preview image for pages that don't set their own. Next.js replaces the whole
// openGraph/twitter object per page, so pages without images spread this in.
export const defaultOgImage = {
  url: "/default-og.png",
  width: 2400,
  height: 1260,
  alt: "A Pattern Language for AI Agents",
} as const;
