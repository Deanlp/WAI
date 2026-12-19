import { type NextRequest } from "next/server";
import { LOCAL, LOOK_COOKIE, LOOK_COOKIE_MAX_AGE, parseLookChoice, safeBackPath } from "@/lib/local";

/**
 * Older review bar links land here. Keep the pick and go back with ?look= on a
 * relative address, so the redirect can never switch host or lose the cookie.
 */
export function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const choice = parseLookChoice(params.get("set"));
  const back = safeBackPath(params.get("back")).split("?")[0];
  return new Response(null, {
    status: 303,
    headers: {
      Location: `${back}?look=${choice}`,
      "Cache-Control": "no-store",
      "Set-Cookie": `${LOOK_COOKIE}=${choice}; Path=${LOCAL.basePath || "/"}; Max-Age=${LOOK_COOKIE_MAX_AGE}; SameSite=Lax`,
    },
  });
}
