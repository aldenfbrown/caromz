// default open-next.config.ts file created by @opennextjs/cloudflare
import { defineCloudflareConfig } from "@opennextjs/cloudflare";

export default {
  ...defineCloudflareConfig(),
  // Cloudflare runs `npm run build`, then `wrangler deploy`. Wrangler calls
  // `opennextjs-cloudflare deploy` and expects this build to have already
  // compiled the OpenNext config. Run Next.js directly so that step does not
  // call `npm run build` again.
  buildCommand: "next build",
};
