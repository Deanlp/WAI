import "server-only";

/**
 * DEMO PAYMENTS (testing interest and the purchase flow without real money).
 *
 * With PAYMENT_MODE=demo, "Buy now" creates the normal pending order but sends
 * the buyer to an on-site demo payment page (/checkout/demo-pay) instead of
 * Payfast. Confirming there marks the order paid and unlocks the course through
 * the same fulfilment code the Payfast ITN uses.
 *
 * ⚠️ While this is on, ANYONE can unlock the paid courses for free.
 * Remove PAYMENT_MODE (or set it to "payfast") before taking real payments.
 */
export function isDemoPayments() {
  return (process.env.PAYMENT_MODE ?? "").trim().toLowerCase() === "demo";
}
