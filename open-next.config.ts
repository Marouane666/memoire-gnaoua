import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Pas de cache incrémental (R2) pour l'instant : les pages sont pré-générées au build.
// Voir https://opennext.js.org/cloudflare/caching pour l'ajouter plus tard.
export default defineCloudflareConfig({});
