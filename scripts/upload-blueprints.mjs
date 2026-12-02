#!/usr/bin/env node
/**
 * Uploads content/blueprints/*.json to Supabase Storage at
 * course-assets/blueprints/<file>. Lessons link to /api/blueprints/<file>,
 * which checks course access and redirects to a short-lived signed URL.
 *
 * Usage (reads .env.local automatically on Node 20.12+):
 *   node --env-file=.env.local scripts/upload-blueprints.mjs
 *   # or: npm run blueprints:upload  (with env vars exported)
 */
import { readdirSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error("Set SUPABASE_URL (or NEXT_PUBLIC_SUPABASE_URL) and SUPABASE_SERVICE_ROLE_KEY.");
  process.exit(1);
}

const supabase = createClient(url, key, { auth: { persistSession: false } });
const dir = join(dirname(fileURLToPath(import.meta.url)), "../content/blueprints");

const { error: bucketError } = await supabase.storage.createBucket("course-assets", { public: false });
if (bucketError && !/already exists/i.test(bucketError.message)) {
  console.error("Bucket error:", bucketError.message);
  process.exit(1);
}

for (const file of readdirSync(dir).filter((f) => f.endsWith(".json"))) {
  const body = readFileSync(join(dir, file));
  const { error } = await supabase.storage
    .from("course-assets")
    .upload(`blueprints/${file}`, body, { contentType: "application/json", upsert: true });
  console.log(error ? `✗ ${file}: ${error.message}` : `✓ blueprints/${file}`);
}
