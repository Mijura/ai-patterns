import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  async redirects() {
    return [
      {
        source: "/blog/the-brief-history-of-software-architecture",
        destination: "/blog/pattern-language-for-agentic-systems",
        permanent: true,
      },
      {
        source: "/glossary",
        destination: "/agent-glossary",
        permanent: true,
      },
      {
        source: "/glossary/:path*",
        destination: "/agent-glossary/:path*",
        permanent: true,
      },
      {
        source: "/writing",
        destination: "/#blog",
        permanent: true,
      },
      {
        source: "/writing/:path*",
        destination: "/blog/:path*",
        permanent: true,
      },
      {
        source: "/agent-glossary/user-message",
        destination: "/agent-glossary/user-prompt",
        permanent: true,
      },
      {
        source: "/agent-glossary/model-answer",
        destination: "/agent-glossary/assistant-message",
        permanent: true,
      },
      {
        source: "/blog/visualizing-hronika-architecture-with-eventcatalog",
        destination:
          "/blog/visualizing-software-architecture-with-eventcatalog",
        permanent: true,
      },
      {
        source: "/patterns/agent-checkpoints",
        destination: "/patterns/loop-checkpoints",
        permanent: true,
      },
      {
        source: "/patterns/behavior-rules",
        destination: "/patterns/behavior-policy",
        permanent: true,
      },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
