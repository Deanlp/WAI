/** Pure IP helpers (no Next.js imports) so they can be unit-tested. */

/**
 * Payfast's documented ITN source ranges. Check these against
 * https://developers.payfast.co.za/docs#step_4_confirm_payment when going live –
 * Payfast occasionally adds ranges. The hostnames in PAYFAST_VALID_HOSTS are
 * resolved live as well, so a missing range here is usually still covered.
 */
export const PAYFAST_CIDRS = ["197.97.145.144/28", "41.74.179.192/27", "102.216.36.0/28", "102.216.36.128/28", "144.126.193.139/32"];

function ipv4ToInt(ip: string) {
  const parts = ip.split(".").map(Number);
  if (parts.length !== 4 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) return null;
  return ((parts[0]! << 24) >>> 0) + (parts[1]! << 16) + (parts[2]! << 8) + parts[3]!;
}

export function ipInCidr(ip: string, cidr: string) {
  const [range, bitsStr] = cidr.split("/");
  const ipInt = ipv4ToInt(ip);
  const rangeInt = ipv4ToInt(range ?? "");
  const bits = Number(bitsStr);
  if (ipInt === null || rangeInt === null) return false;
  const mask = bits === 0 ? 0 : (~0 << (32 - bits)) >>> 0;
  return (ipInt & mask) === (rangeInt & mask);
}

