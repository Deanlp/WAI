import { NextResponse, type NextRequest } from "next/server";
import { LOCAL, LOOK_COOKIE, parseLookChoice, safeBackPath } from "@/lib/local";

/** The review bar's links land here: keep the chosen look in a cookie, then go back. */
export function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const choice = parseLookChoice(params.get("set"));
  const res = NextResponse.redirect(new URL(safeBackPath(params.get("back")), request.url), 303);
  res.cookies.set(LOOK_COOKIE, choice, {
    path: LOCAL.basePath || "/",
    maxAge: 60 * 60 * 24 * 30,
    sameSite: "lax",
    httpOnly: true,
  });
  return res;
}
