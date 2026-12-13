// Build du site.
// - En local : `next build` seulement.
// - Sur Cloudflare (Workers Builds définit WORKERS_CI) : on prépare aussi le bundle
//   OpenNext, que `wrangler deploy` attend dans .open-next/.
import { execSync } from "node:child_process";

const run = (cmd) => execSync(cmd, { stdio: "inherit" });

run("next build");

if (process.env.WORKERS_CI || process.env.OPENNEXT_BUILD) {
  run("opennextjs-cloudflare build --skipNextBuild");
}
