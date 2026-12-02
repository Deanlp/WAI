/**
 * Payfast signature helpers (pure functions – no Next.js imports, so they
 * can be unit-tested with `node --test`).
 *
 * Docs: https://developers.payfast.co.za/docs#step_2_signature
 *
 * The signature is an MD5 hash of the URL-encoded "key=value" pairs joined
 * with "&", IN THE ORDER Payfast specifies (not alphabetical), with the
 * optional passphrase appended as "&passphrase=...". Note: the merchant KEY
 * is one of the fields; the secret that is appended is the PASSPHRASE you
 * set under Settings → Developer Settings in the Payfast dashboard.
 */
import { createHash } from "node:crypto";

/** Field order for the hosted checkout form, as listed in the Payfast docs. */
export const PAYFAST_CHECKOUT_FIELD_ORDER = [
  "merchant_id",
  "merchant_key",
  "return_url",
  "cancel_url",
  "notify_url",
  "name_first",
  "name_last",
  "email_address",
  "cell_number",
  "m_payment_id",
  "amount",
  "item_name",
  "item_description",
  "custom_int1",
  "custom_int2",
  "custom_int3",
  "custom_int4",
  "custom_int5",
  "custom_str1",
  "custom_str2",
  "custom_str3",
  "custom_str4",
  "custom_str5",
  "email_confirmation",
  "confirmation_address",
  "payment_method",
] as const;

export type PayfastCheckoutField = (typeof PAYFAST_CHECKOUT_FIELD_ORDER)[number];
export type PayfastCheckoutData = Partial<Record<PayfastCheckoutField, string>>;

/** PHP-style urlencode as used in Payfast's own Node.js example (spaces → "+", uppercase hex). */
export function payfastEncode(value: string) {
  return encodeURIComponent(value.trim()).replace(/%20/g, "+");
}

export function md5(input: string) {
  return createHash("md5").update(input).digest("hex");
}

/** Build the parameter string for a checkout request: Payfast field order, empty values skipped. */
export function checkoutParamString(data: PayfastCheckoutData) {
  return PAYFAST_CHECKOUT_FIELD_ORDER.filter((key) => data[key] !== undefined && String(data[key]).trim() !== "")
    .map((key) => `${key}=${payfastEncode(String(data[key]))}`)
    .join("&");
}

/** Signature for the hosted checkout form. */
export function generateCheckoutSignature(data: PayfastCheckoutData, passphrase?: string | null) {
  let paramString = checkoutParamString(data);
  if (passphrase) paramString += `&passphrase=${payfastEncode(passphrase)}`;
  return md5(paramString);
}

/**
 * Parameter string for an ITN (notify) POST: every received field EXCEPT
 * "signature", in the order Payfast sent them, INCLUDING empty values.
 */
export function itnParamString(entries: [string, string][]) {
  return entries
    .filter(([key]) => key !== "signature")
    .map(([key, value]) => `${key}=${payfastEncode(value)}`)
    .join("&");
}

export function verifyItnSignature(entries: [string, string][], passphrase?: string | null) {
  const received = entries.find(([key]) => key === "signature")?.[1];
  if (!received) return false;
  let paramString = itnParamString(entries);
  if (passphrase) paramString += `&passphrase=${payfastEncode(passphrase)}`;
  const expected = md5(paramString);
  return timingSafeEqualHex(expected, received.toLowerCase());
}

function timingSafeEqualHex(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/** Payfast amounts are rand strings with two decimals: 699 → "699.00". */
export function formatPayfastAmount(amountZar: number) {
  return amountZar.toFixed(2);
}

/** Compare the ITN's amount_gross with the order amount (within 1 cent). */
export function amountsMatch(amountZar: number, amountGross: string | undefined | null) {
  if (!amountGross) return false;
  const gross = Number.parseFloat(amountGross);
  if (!Number.isFinite(gross)) return false;
  return Math.abs(gross - amountZar) <= 0.01;
}

/** Order reference in the format MAI-YYYYMMDD-XXXX (SAST date, random 4 digits). */
export function generateOrderId(now = new Date(), random: () => number = Math.random) {
  const sast = new Date(now.getTime() + 2 * 60 * 60 * 1000); // Africa/Johannesburg is UTC+2, no DST
  const ymd = sast.toISOString().slice(0, 10).replace(/-/g, "");
  const suffix = Math.floor(random() * 10000)
    .toString()
    .padStart(4, "0");
  return `MAI-${ymd}-${suffix}`;
}
