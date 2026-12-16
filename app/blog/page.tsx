import type { Metadata } from "next";
import { Breadcrumb } from "@/components/breadcrumb";
import { JsonLd } from "@/components/json-ld";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { PostCard } from "@/components/post-card";
import { SiteFooter } from "@/components/site-footer";
import { getAllPostsByDate } from "@/data/posts";
import { defaultOgImage, site } from "@/lib/site";

const TITLE = "Blog";
const DESCRIPTION = "Notes on my startup journey.";
const canonical = "/blog";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: {
    canonical,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: canonical,
    siteName: site.name,
    locale: "en_US",
    type: "website",
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    creator: site.twitter,
    images: [defaultOgImage],
  },
};

export default function BlogPage() {
  const posts = getAllPostsByDate();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: TITLE,
          description: DESCRIPTION,
          url: `${site.url}${canonical}`,
          blogPost: posts.map((post) => ({
            "@type": "BlogPosting",
            headline: post.title,
            url: `${site.url}${post.href}`,
            datePublished: post.publishedAt,
            author: { "@type": "Person", name: post.author.name },
          })),
        }}
      />
      <article>
        <Breadcrumb
          items={[
            { label: "Homepage", href: "/" },
            { label: TITLE, href: canonical },
          ]}
        />
        <h1 className="text-4xl leading-tight tracking-tight sm:text-5xl">
          {TITLE}
        </h1>
        <p className="mt-6 text-[16px] text-muted italic">{DESCRIPTION}</p>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2">
          {posts.map((post) => (
            <li key={post.slug}>
              <PostCard
                post={post}
                className="h-full"
                sizes="(min-width: 768px) 384px, (min-width: 640px) 50vw, 100vw"
              />
            </li>
          ))}
        </ul>
      </article>

      <NewsletterSignup />
      <SiteFooter />
    </>
  );
}
