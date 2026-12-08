/**
 * Reduce whatever was pasted (e.g. ".../rest/v1/" from the Supabase API
 * settings page, or a trailing slash) to the bare project origin. A path on
 * this URL makes every query fail with PGRST125 "Invalid path".
 */
function supabaseOrigin(value) {
  const raw = (value ?? "").trim();
  if (!raw) return "";
  try {
    return new URL(raw).origin;
  } catch {
    return raw.replace(/\/+$/, "");
  }
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Accept either SUPABASE_URL / SUPABASE_ANON_KEY or the NEXT_PUBLIC_ variants,
  // and expose them to the browser client (the anon key is designed to be public;
  // RLS protects the data).
  env: {
    NEXT_PUBLIC_SUPABASE_URL: supabaseOrigin(process.env.NEXT_PUBLIC_SUPABASE_URL ?? process.env.SUPABASE_URL),
    NEXT_PUBLIC_SUPABASE_ANON_KEY: (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? process.env.SUPABASE_ANON_KEY ?? "").trim(),
  },
  // No Next.js image optimisation on Workers without an Images binding; the site
  // is text-first and ships no large images anyway.
  images: { unoptimized: true },
  async redirects() {
    return [
      // "AI on a Data Budget" was folded into the free "How AI Works" course (Dec 2026).
      { source: "/courses/ai-on-a-data-budget/:path*", destination: "/courses/how-ai-works", permanent: true },
      { source: "/courses/ai-on-a-data-budget", destination: "/courses/how-ai-works", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
        ],
      },
    ];
  },
};

export default nextConfig;

// Lets `next dev` read Cloudflare bindings/vars (wrangler.jsonc + .dev.vars).
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();
