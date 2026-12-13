import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

const config = {
  ...defineCloudflareConfig({
    // Les pages sont toutes pré-générées au build : on les sert depuis les assets
    // statiques du Worker. Pas de bucket R2, pas de revalidation.
    // (Sans cache, OpenNext utilise un cache « dummy » qui fait planter chaque requête.)
    // Voir https://opennext.js.org/cloudflare/caching
    incrementalCache: staticAssetsIncrementalCache,
  }),
  // OpenNext lance lui-même `next build` (en mode standalone). On n'appelle pas
  // `pnpm build`, qui renvoie vers scripts/build.mjs et bouclerait.
  buildCommand: "next build",
};

export default config;
