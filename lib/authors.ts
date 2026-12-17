export type Author = {
  name: string;
  /** Where the name links to: the person's X profile. */
  url: string;
  /** X handle, used for twitter:creator. */
  twitter: string;
  github: string;
  linkedin: string;
  /** Photo in /public, or undefined to show initials. */
  photo?: string;
  initials: string;
};

export const authors = {
  vilotijevic: {
    name: "Miodrag Vilotijević",
    url: "https://x.com/Mijuraaa",
    twitter: "@Mijuraaa",
    github: "Mijura",
    linkedin: "https://www.linkedin.com/in/miodrag-vilotijevic",
    photo: "/miodrag.png",
    initials: "MV",
  },
  todorovic: {
    name: "Miodrag Todorović",
    url: "https://x.com/lotus_sbc",
    twitter: "@lotus_sbc",
    github: "Lotus015",
    linkedin: "https://www.linkedin.com/in/lotus015/",
    photo: "/miodrag-todorovic.jpg",
    initials: "MT",
  },
} satisfies Record<string, Author>;

export const githubUsernames: string[] = Object.values(authors).map(
  (author) => author.github,
);
