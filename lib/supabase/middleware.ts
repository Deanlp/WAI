import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import type { Database } from "./types";
import { supabaseUrl } from "@/lib/env";

const PROTECTED_PREFIXES = ["/dashboard", "/account", "/checkout"];
/** Lesson pages need a login (free and paid). Course overview pages stay public. */
const LESSON_PATH = /^\/courses\/[^/]+\/lessons\/[^/]+\/?$/;

/** Refreshes the Supabase session cookie and redirects anonymous users away from protected routes. */
export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });

  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !key) return response; // not configured yet – pages will show a setup error
  const url = supabaseUrl();

  const supabase = createServerClient<Database>(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  // Do not put code between createServerClient and getUser() – see @supabase/ssr docs.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname, search } = request.nextUrl;
  // Pages re-check auth themselves; this gives a clean 307 before any streaming starts.
  const needsAuth =
    (PROTECTED_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`)) && pathname !== "/checkout/cancel") ||
    LESSON_PATH.test(pathname);

  if (!user && needsAuth) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/login";
    loginUrl.search = `?redirect=${encodeURIComponent(pathname + search)}`;
    return NextResponse.redirect(loginUrl);
  }

  return response;
}
