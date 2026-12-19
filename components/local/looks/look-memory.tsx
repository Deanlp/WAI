"use client";

import { useEffect } from "react";
import { LOCAL, LOOK_COOKIE, LOOK_COOKIE_MAX_AGE, type LookChoice } from "@/lib/local";

/**
 * When a page was opened with ?look=, remember that pick in the browser so the
 * other business pages open in the same look. Renders nothing.
 */
export function LookMemory({ choice }: { choice: LookChoice }) {
  useEffect(() => {
    if (!new URLSearchParams(window.location.search).has("look")) return;
    document.cookie = `${LOOK_COOKIE}=${choice}; path=${LOCAL.basePath || "/"}; max-age=${LOOK_COOKIE_MAX_AGE}; samesite=lax`;
  }, [choice]);
  return null;
}
