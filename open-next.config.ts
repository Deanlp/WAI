import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Every page is rendered per request (they depend on the logged-in user), so no
// incremental cache (R2/KV) is needed. See https://opennext.js.org/cloudflare
export default defineCloudflareConfig({});
