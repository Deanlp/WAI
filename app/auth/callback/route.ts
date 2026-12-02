import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { safeRedirect } from "@/lib/auth/redirect";

/**
 * PKCE callback for email confirmation, magic links and password-reset
 * links. Supabase redirects here with ?code=...; we exchange it for a
 * session cookie and send the user on to ?next=.
 *
 * Add <NEXT_PUBLIC_APP_URL>/auth/callback to Supabase → Authentication →
 * URL Configuration → Redirect URLs.
 */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = safeRedirect(searchParams.get("next"));

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(`${origin}${next}`);
  }

  return NextResponse.redirect(`${origin}/login?error=link&redirect=${encodeURIComponent(next)}`);
}
