export type Post = {
  slug: string;
  title: string;
  href: string;
  description: string;
  image: string;
  imageAlt: string;
  publishedAt: string;
};

export const posts: Post[] = [
  {
    slug: "genius-is-obsession",
    title: "Genius is Obsession",
    href: "/writing/genius-is-obsession",
    description:
      "A man reads Geroski. A boxer on TV says genius is obsession. He goes deeper into dominant design — and the world tells him to stop.",
    image: "/writing/genius-is-obsession/chris-eubank.png",
    imageAlt:
      "Chris Eubank Sr mid-speech, hand raised, declaring with intensity",
    publishedAt: "2026-06-23T10:00:00.000Z",
  },
];
