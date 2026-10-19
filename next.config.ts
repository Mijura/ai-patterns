import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  async redirects() {
    return [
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
