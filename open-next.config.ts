import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Every page is rendered per request (they depend on the logged-in user), so no
// incremental cache (R2/KV) is needed. See https://opennext.js.org/cloudflare
const config = defineCloudflareConfig({});

export default {
  ...config,
  // package.json's "build" script runs the OpenNext (Cloudflare) build, so OpenNext
  // must call Next.js directly here instead of `npm run build` (which would loop).
  buildCommand: "npx next build",
};
