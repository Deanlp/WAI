/**
 * Run with: npm test   (Node 22+, uses --experimental-strip-types)
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import {
  amountsMatch,
  checkoutParamString,
  formatPayfastAmount,
  generateCheckoutSignature,
  generateOrderId,
  payfastEncode,
  verifyItnSignature,
} from "../lib/payfast/signature.ts";

const md5 = (s: string) => createHash("md5").update(s).digest("hex");

test("payfastEncode matches PHP urlencode for spaces and specials", () => {
  assert.equal(payfastEncode("MAI Academy: Get More Leads"), "MAI+Academy%3A+Get+More+Leads");
  assert.equal(payfastEncode(" https://x.co.za/a?b=c "), "https%3A%2F%2Fx.co.za%2Fa%3Fb%3Dc");
  assert.equal(payfastEncode("Automate & Save Hours – R999"), "Automate+%26+Save+Hours+%E2%80%93+R999");
});

test("checkout param string follows Payfast field order, not insertion order, and skips empties", () => {
  const s = checkoutParamString({
    amount: "699.00",
    merchant_key: "46f0cd694581a",
    item_name: "Test",
    merchant_id: "10000100",
    name_last: "",
    m_payment_id: "MAI-20261202-0001",
  });
  assert.equal(s, "merchant_id=10000100&merchant_key=46f0cd694581a&m_payment_id=MAI-20261202-0001&amount=699.00&item_name=Test");
});

test("checkout signature appends passphrase and is MD5", () => {
  const data = { merchant_id: "10000100", merchant_key: "46f0cd694581a", amount: "699.00", item_name: "Test Item" };
  const base = "merchant_id=10000100&merchant_key=46f0cd694581a&amount=699.00&item_name=Test+Item";
  assert.equal(generateCheckoutSignature(data), md5(base));
  assert.equal(generateCheckoutSignature(data, "jt7NOE43FZPn"), md5(`${base}&passphrase=jt7NOE43FZPn`));
});

test("ITN signature verifies in received order, includes empty values, rejects tampering", () => {
  const passphrase = "jt7NOE43FZPn";
  const fields: [string, string][] = [
    ["m_payment_id", "MAI-20261202-0001"],
    ["pf_payment_id", "1089250"],
    ["payment_status", "COMPLETE"],
    ["item_name", "MAI Academy: Get More Leads with AI"],
    ["name_last", ""],
    ["amount_gross", "699.00"],
    ["merchant_id", "10000100"],
  ];
  const paramString = fields.map(([k, v]) => `${k}=${payfastEncode(v)}`).join("&");
  const signature = md5(`${paramString}&passphrase=${passphrase}`);

  assert.equal(verifyItnSignature([...fields, ["signature", signature]], passphrase), true);
  assert.equal(verifyItnSignature([...fields, ["signature", signature]], "wrong"), false);

  const tampered = fields.map(([k, v]) => [k, k === "amount_gross" ? "1.00" : v]) as [string, string][];
  assert.equal(verifyItnSignature([...tampered, ["signature", signature]], passphrase), false);
  assert.equal(verifyItnSignature(fields, passphrase), false, "missing signature");
});

test("amount helpers", () => {
  assert.equal(formatPayfastAmount(699), "699.00");
  assert.equal(amountsMatch(699, "699.00"), true);
  assert.equal(amountsMatch(699, "699.01"), true);
  assert.equal(amountsMatch(699, "698.00"), false);
  assert.equal(amountsMatch(999, undefined), false);
  assert.equal(amountsMatch(999, "abc"), false);
});

test("order id format MAI-YYYYMMDD-XXXX uses SAST date", () => {
  // 23:30 UTC on 1 Dec = 01:30 SAST on 2 Dec
  const id = generateOrderId(new Date("2026-12-01T23:30:00Z"), () => 0.0427);
  assert.equal(id, "MAI-20261202-0427");
  assert.match(generateOrderId(), /^MAI-\d{8}-\d{4}$/);
});

test("Payfast ITN source IP ranges", async () => {
  const { ipInCidr, PAYFAST_CIDRS } = await import("../lib/payfast/ip.ts");
  assert.equal(ipInCidr("197.97.145.150", "197.97.145.144/28"), true);
  assert.equal(ipInCidr("197.97.145.160", "197.97.145.144/28"), false);
  assert.equal(ipInCidr("41.74.179.223", "41.74.179.192/27"), true);
  assert.equal(ipInCidr("144.126.193.139", "144.126.193.139/32"), true);
  assert.equal(PAYFAST_CIDRS.some((c) => ipInCidr("8.8.8.8", c)), false);
  assert.equal(ipInCidr("2001:db8::1", "41.74.179.192/27"), false);
});
