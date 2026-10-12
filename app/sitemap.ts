import type { MetadataRoute } from "next";
import { posts } from "@/data/posts";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...posts.map((post) => ({
      url: `${site.url}${post.href}`,
      lastModified: post.publishedAt,
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
  ];
}
