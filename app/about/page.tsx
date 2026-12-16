import type { Metadata } from "next";
import { Breadcrumb } from "@/components/breadcrumb";
import { FounderProfile } from "@/components/founder-profile";
import { JsonLd } from "@/components/json-ld";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { SiteFooter } from "@/components/site-footer";
import { authors } from "@/lib/authors";
import { defaultOgImage, site } from "@/lib/site";

const TITLE = "About us";
const DESCRIPTION =
  "Miodrag Vilotijević and Miodrag Todorović, co-founders of JigJoy, building open-source AI projects and collecting patterns for AI agents.";
const canonical = "/about";

const textLink =
  "text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  authors: [{ name: site.author.name, url: site.author.url }],
  creator: site.author.name,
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

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: TITLE,
          description: DESCRIPTION,
          url: `${site.url}${canonical}`,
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
        <div className="mt-10 text-[15px] leading-relaxed text-ink/80">
          <p className="mb-6">
            We&apos;re{" "}
            <a
              href="https://x.com/Mijuraaa"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              Miodrag Vilotijević
            </a>{" "}
            and{" "}
            <a
              href="https://x.com/lotus_sbc"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              Miodrag Todorović
            </a>
            , co-founders of JigJoy. For the last three years, we have been
            building open-source AI projects: a vibe coding platform, a
            TypeScript framework for concurrent agents, a software factory on
            top of it, and{" "}
            <a
              href="https://hronika.io"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              Hronika
            </a>
            , version control for AI agents. Along the way, we noticed
            established patterns and introduced our own to solve the problems
            we ran into.
          </p>
          <p>
            Want to contribute a pattern? Contact us at{" "}
            <a href="mailto:miodrag.vilotijevic@jigjoy.ai" className={textLink}>
              miodrag.vilotijevic@jigjoy.ai
            </a>
            .
          </p>
        </div>

        <div className="mt-14 grid gap-14 border-t border-line pt-10 sm:grid-cols-2 sm:gap-10">
          <FounderProfile author={authors.vilotijevic} />
          <FounderProfile author={authors.todorovic} />
        </div>
      </article>

      <NewsletterSignup />
      <SiteFooter />
    </>
  );
}
