/**
 * Only allow same-site relative redirects ("/dashboard"), never
 * "//evil.com" or "https://evil.com" – prevents open-redirect abuse
 * of the ?redirect= parameter.
 */
export function safeRedirect(target: string | null | undefined, fallback = "/dashboard") {
  if (!target || typeof target !== "string") return fallback;
  if (!target.startsWith("/") || target.startsWith("//") || target.startsWith("/\\")) return fallback;
  return target;
}
