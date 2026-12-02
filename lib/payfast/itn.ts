import "server-only";
import { PAYFAST_VALID_HOSTS } from "./config";
import { PAYFAST_CIDRS, ipInCidr } from "./ip";

/**
 * Resolve a hostname with DNS-over-HTTPS. Works on Cloudflare Workers,
 * Vercel and plain Node alike (node:dns is not fully available on Workers).
 */
async function resolveHost(host: string): Promise<string[]> {
  const lookups = ["A", "AAAA"].map(async (type) => {
    const res = await fetch(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(host)}&type=${type}`, {
      headers: { accept: "application/dns-json" },
      cache: "no-store",
    });
    if (!res.ok) return [] as string[];
    const json = (await res.json()) as { Answer?: { type: number; data: string }[] };
    return (json.Answer ?? []).filter((a) => a.type === 1 || a.type === 28).map((a) => a.data.toLowerCase());
  });
  const settled = await Promise.allSettled(lookups);
  return settled.flatMap((r) => (r.status === "fulfilled" ? r.value : []));
}

/** ITN check 2: the request must come from a Payfast server. */
export async function isValidPayfastSource(rawIp: string | null) {
  if (!rawIp) return false;
  const ip = rawIp.replace(/^::ffff:/, "").toLowerCase();
  if (PAYFAST_CIDRS.some((cidr) => ipInCidr(ip, cidr))) return true;
  const resolved = await Promise.allSettled(PAYFAST_VALID_HOSTS.map(resolveHost));
  return resolved.some((r) => r.status === "fulfilled" && r.value.includes(ip));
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

/**
 * The caller's real IP. On Cloudflare this is CF-Connecting-IP (set by
 * Cloudflare's edge, can't be spoofed by the client when traffic is proxied);
 * elsewhere the first X-Forwarded-For hop.
 */
export function clientIp(headers: Headers) {
  const cf = headers.get("cf-connecting-ip");
  if (cf) return cf.trim();
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]!.trim();
  return headers.get("x-real-ip");
}
