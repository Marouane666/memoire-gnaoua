// Build du site.
// - En local : `next build`.
// - Sur Cloudflare (Workers Builds définit WORKERS_CI) : `opennextjs-cloudflare build`,
//   qui lance lui-même `next build` en mode standalone (voir open-next.config.ts)
//   puis prépare le bundle .open-next/ attendu par `wrangler deploy`.
import { execSync } from "node:child_process";

const onCloudflare = Boolean(process.env.WORKERS_CI || process.env.OPENNEXT_BUILD);

execSync(onCloudflare ? "opennextjs-cloudflare build" : "next build", { stdio: "inherit" });
