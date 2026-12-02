import "server-only";
import { appUrl } from "@/lib/env";

/**
 * Payfast configuration.
 *
 * SANDBOX TESTING:
 *   PAYFAST_URL=https://sandbox.payfast.co.za/eng/process
 *   Use the sandbox merchant ID/key from https://sandbox.payfast.co.za (log in
 *   with your Payfast account → the sandbox dashboard shows your test merchant
 *   details). If you set a passphrase in the sandbox settings, put the same
 *   value in PAYFAST_PASSPHRASE – the signatures must match exactly.
 *
 * LIVE:
 *   PAYFAST_URL=https://www.payfast.co.za/eng/process
 *   A passphrase is strongly recommended in live mode.
 *
 * The notify_url must be publicly reachable (Payfast cannot call localhost).
 * For local testing use `npm run payfast:mock-itn` or a tunnel such as ngrok.
 */
export function getPayfastConfig() {
  const merchantId = process.env.PAYFAST_MERCHANT_ID;
  const merchantKey = process.env.PAYFAST_MERCHANT_KEY;
  const processUrl = process.env.PAYFAST_URL ?? "https://sandbox.payfast.co.za/eng/process";

  if (!merchantId || !merchantKey) {
    throw new Error("Payfast is not configured: set PAYFAST_MERCHANT_ID and PAYFAST_MERCHANT_KEY (see .env.example).");
  }

  const processHost = new URL(processUrl).host;
  const isSandbox = processHost.startsWith("sandbox.");
  const base = appUrl();

  return {
    merchantId,
    merchantKey,
    passphrase: process.env.PAYFAST_PASSPHRASE || null,
    processUrl,
    /** Server-to-server confirmation endpoint (ITN step 4). */
    validateUrl: `https://${processHost}/eng/query/validate`,
    isSandbox,
    returnUrl: `${base}/checkout/success`,
    cancelUrl: `${base}/checkout/cancel`,
    notifyUrl: process.env.PAYFAST_NOTIFY_URL || `${base}/api/payfast/notify`,
  };
}

/** Hosts Payfast sends ITNs from. The source IP is checked against their DNS records. */
export const PAYFAST_VALID_HOSTS = [
  "www.payfast.co.za",
  "sandbox.payfast.co.za",
  "w1w.payfast.co.za",
  "w2w.payfast.co.za",
];

/**
 * Local development only: skip the source-IP and server-confirmation checks so
 * `npm run payfast:mock-itn` can simulate a payment. Ignored in production.
 * The signature, merchant, amount and status checks still run.
 */
export function skipRemoteItnChecks() {
  return process.env.NODE_ENV !== "production" && process.env.PAYFAST_ITN_SKIP_REMOTE_CHECKS === "true";
}
