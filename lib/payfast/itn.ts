import "server-only";
import { lookup } from "node:dns/promises";
import { PAYFAST_VALID_HOSTS } from "./config";

/** ITN check 2: the request must come from a Payfast server. */
export async function isValidPayfastSource(ip: string | null) {
  if (!ip) return false;
  const results = await Promise.allSettled(PAYFAST_VALID_HOSTS.map((host) => lookup(host, { all: true })));
  const validIps = new Set<string>();
  for (const r of results) {
    if (r.status === "fulfilled") r.value.forEach((a) => validIps.add(a.address));
  }
  return validIps.has(ip.replace(/^::ffff:/, ""));
}

/** ITN check 4: ask Payfast to confirm the data it sent us is genuine. */
export async function confirmWithPayfast(validateUrl: string, paramString: string) {
  try {
    const res = await fetch(validateUrl, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: paramString,
      cache: "no-store",
    });
    const text = (await res.text()).trim();
    return text === "VALID";
  } catch {
    return false;
  }
}

/** First IP in X-Forwarded-For (set by Vercel), falling back to X-Real-IP. */
export function clientIp(headers: Headers) {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]!.trim();
  return headers.get("x-real-ip");
}
