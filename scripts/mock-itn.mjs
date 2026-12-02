#!/usr/bin/env node
/**
 * Simulates a Payfast ITN for a pending order so you can test the full
 * "pay → enrol" flow locally without exposing localhost to the internet.
 *
 * 1. In .env.local set PAYFAST_ITN_SKIP_REMOTE_CHECKS=true (ignored in production)
 * 2. npm run dev, log in, click "Buy now" → you'll be sent to the Payfast
 *    sandbox. Note the order number (MAI-YYYYMMDD-XXXX) on the Payfast page or in
 *    the orders table, then cancel/close the Payfast tab.
 * 3. node --env-file=.env.local scripts/mock-itn.mjs MAI-20261202-1234 699.00
 * 4. Visit /checkout/success?order=MAI-20261202-1234 – you should be enrolled.
 *
 * The request is signed exactly like Payfast signs it, so the signature,
 * merchant, amount and status checks in /api/payfast/notify all run for real.
 */
import { createHash } from "node:crypto";

const [orderId, amount = "699.00", status = "COMPLETE"] = process.argv.slice(2);
if (!orderId) {
  console.error("Usage: node scripts/mock-itn.mjs <MAI-order-id> [amount e.g. 699.00] [COMPLETE|CANCELLED]");
  process.exit(1);
}

const appUrl = (process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000").replace(/\/+$/, "");
const merchantId = process.env.PAYFAST_MERCHANT_ID;
const passphrase = process.env.PAYFAST_PASSPHRASE || "";
if (!merchantId) {
  console.error("Set PAYFAST_MERCHANT_ID (use --env-file=.env.local).");
  process.exit(1);
}

const gross = Number(amount);
const fields = [
  ["m_payment_id", orderId],
  ["pf_payment_id", String(Math.floor(1_000_000 + Math.random() * 8_999_999))],
  ["payment_status", status],
  ["item_name", "MAI Academy: test"],
  ["item_description", ""],
  ["amount_gross", gross.toFixed(2)],
  ["amount_fee", (-(gross * 0.035 + 2)).toFixed(2)],
  ["amount_net", (gross - (gross * 0.035 + 2)).toFixed(2)],
  ["custom_str1", ""],
  ["name_first", "Test"],
  ["name_last", ""],
  ["email_address", "test@example.co.za"],
  ["merchant_id", merchantId],
];

const enc = (v) => encodeURIComponent(v.trim()).replace(/%20/g, "+");
let paramString = fields.map(([k, v]) => `${k}=${enc(v)}`).join("&");
const toSign = passphrase ? `${paramString}&passphrase=${enc(passphrase)}` : paramString;
const signature = createHash("md5").update(toSign).digest("hex");
paramString += `&signature=${signature}`;

const res = await fetch(`${appUrl}/api/payfast/notify`, {
  method: "POST",
  headers: { "Content-Type": "application/x-www-form-urlencoded" },
  body: paramString,
});
console.log(`POST /api/payfast/notify → ${res.status} ${await res.text()}`);
