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
  {
    slug: "the-moment-of-joy",
    title: "The Moment of Joy",
    href: "/writing/the-moment-of-joy",
    description:
      "Discover the emotional core behind JigJoy's mission. From a co-founder's breakthrough moment to the universal joy of creation, learn why we're building tools that make everyone a creator.",
    image: "/writing/the-moment-of-joy/thumbnail-og.png",
    imageAlt: "The Moment of Joy",
    publishedAt: "2025-08-03T00:00:00.000Z",
  },
];
