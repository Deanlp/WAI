import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

/**
 * GET /api/health – quick deployment check. Reports whether settings are
 * present (never their values) and whether the database answers.
 */
export async function GET() {
  const env = {
    NEXT_PUBLIC_APP_URL: Boolean(process.env.NEXT_PUBLIC_APP_URL),
    NEXT_PUBLIC_SUPABASE_URL: Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL),
    NEXT_PUBLIC_SUPABASE_ANON_KEY: Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
    SUPABASE_SERVICE_ROLE_KEY: Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY),
    PAYFAST_MERCHANT_ID: Boolean(process.env.PAYFAST_MERCHANT_ID),
    PAYFAST_MERCHANT_KEY: Boolean(process.env.PAYFAST_MERCHANT_KEY),
    PAYMENT_MODE: process.env.PAYMENT_MODE === "demo" ? "demo" : "payfast",
    PAYFAST_URL_IS_SANDBOX: (process.env.PAYFAST_URL ?? "").includes("sandbox"),
    // Path part only (no host): should be "/" – anything else breaks queries.
    SUPABASE_URL_PATH: (() => {
      try {
        return new URL(process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").pathname;
      } catch {
        return "invalid";
      }
    })(),
  };

  let database: { ok: boolean; courses?: number; error?: string };
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.from("courses").select("slug");
    database = error ? { ok: false, error: `${error.code ?? ""} ${error.message}`.trim() } : { ok: true, courses: data?.length ?? 0 };
  } catch (e) {
    database = { ok: false, error: e instanceof Error ? `${e.name}: ${e.message}` : String(e) };
  }

  return NextResponse.json({ env, database }, { headers: { "Cache-Control": "no-store" } });
}
