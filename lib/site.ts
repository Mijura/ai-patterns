export const site = {
  name: "Miodrag Vilotijević",
  url: "https://miodragvilotijevic.com",
  title: "Miodrag Vilotijević — Books and notes from the startup journey",
  description:
    "Personal website of Miodrag Vilotijević: favorite books and notes from the startup journey.",
  twitter: "@Mijuraaa",
  sameAs: [
    "https://jigjoy.ai",
    "https://github.com/Mijura",
    "https://www.linkedin.com/in/miodrag-vilotijevic",
    "https://x.com/Mijuraaa",
  ],
} as const;

// Preview image for pages that don't set their own. Next.js replaces the whole
// openGraph/twitter object per page, so pages without images spread this in.
export const defaultOgImage = {
  url: "/thumbnail-og.png",
  width: 2400,
  height: 1260,
  alt: "Pattern Language for Agentic Systems",
} as const;
