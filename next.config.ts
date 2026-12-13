import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components (et Partial Prefetching, qui en dépend) désactivés :
  // pas encore pris en charge par OpenNext sur Cloudflare
  // (https://github.com/opennextjs/opennextjs-cloudflare/pull/1318).
  // Le site n'utilise aucune de leurs fonctions ("use cache", cacheLife…).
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
