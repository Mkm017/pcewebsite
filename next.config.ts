import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
  images: {
    // TEMPORARY: sister-site (PIET) assets used until PCE's own photos are in /public/images.
    // See src/lib/images.ts. Remove these once nothing references them.
    remotePatterns: [
      { protocol: "https", hostname: "www.poornimainstitute.edu.in", pathname: "/images/**" },
    ],
  },
};

export default nextConfig;
