import { NextResponse, type NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { getPayfastConfig, skipRemoteItnChecks } from "@/lib/payfast/config";
import { clientIp, confirmWithPayfast, isValidPayfastSource } from "@/lib/payfast/itn";
import { amountsMatch, itnParamString, verifyItnSignature } from "@/lib/payfast/signature";
import type { Json } from "@/lib/supabase/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Payfast ITN (Instant Transaction Notification) webhook.
 * Docs: https://developers.payfast.co.za/docs#step_4_confirm_payment
 *
 * Security checks, in order:
 *   1. Signature matches (MD5 of posted fields + passphrase)
 *   2. Request comes from a Payfast IP address
 *   3. merchant_id is ours
 *   4. Order exists and amount_gross matches the order amount
 *   5. Payfast confirms the data via /eng/query/validate
 * Only then do we mark the order paid and create the enrolment.
 *
 * Idempotent: Payfast may retry the ITN; a paid order is never processed twice.
 *
 * SANDBOX: with PAYFAST_URL=https://sandbox.payfast.co.za/eng/process the
 * validate call goes to sandbox.payfast.co.za automatically. Local testing:
 * set PAYFAST_ITN_SKIP_REMOTE_CHECKS=true (dev only) and run
 * `npm run payfast:mock-itn -- MAI-YYYYMMDD-XXXX`.
 */
export async function POST(request: NextRequest) {
  const rawBody = await request.text();
  const entries = Array.from(new URLSearchParams(rawBody).entries());
  const data = Object.fromEntries(entries) as Record<string, string>;

  let config: ReturnType<typeof getPayfastConfig>;
  try {
    config = getPayfastConfig();
  } catch (e) {
    console.error("[payfast-itn] not configured", e);
    return new NextResponse("Not configured", { status: 500 });
  }

  // 1. Signature
  if (!verifyItnSignature(entries, config.passphrase)) {
    console.warn("[payfast-itn] invalid signature", { m_payment_id: data.m_payment_id });
    return new NextResponse("Invalid signature", { status: 400 });
  }

  const skipRemote = skipRemoteItnChecks();

  // 2. Source IP
  if (!skipRemote && !(await isValidPayfastSource(clientIp(request.headers)))) {
    console.warn("[payfast-itn] invalid source IP", { ip: clientIp(request.headers) });
    return new NextResponse("Invalid source", { status: 403 });
  }

  // 3. Merchant
  if (data.merchant_id !== config.merchantId) {
    console.warn("[payfast-itn] merchant mismatch");
    return new NextResponse("Merchant mismatch", { status: 400 });
  }

  // 4. Order + amount
  const admin = createAdminClient();
  const { data: order } = await admin
    .from("orders")
    .select("id, order_id, user_id, course_id, amount_zar, status")
    .eq("order_id", data.m_payment_id ?? "")
    .maybeSingle();

  if (!order) {
    console.warn("[payfast-itn] unknown order", { m_payment_id: data.m_payment_id });
    return new NextResponse("Unknown order", { status: 404 });
  }

  if (!amountsMatch(order.amount_zar, data.amount_gross)) {
    console.warn("[payfast-itn] amount mismatch", { order: order.order_id, expected: order.amount_zar, got: data.amount_gross });
    await admin
      .from("orders")
      .update({ raw_payload: data as unknown as Json, payfast_payment_id: data.pf_payment_id ?? null })
      .eq("id", order.id);
    return new NextResponse("Amount mismatch", { status: 400 });
  }

  // 5. Server-to-server confirmation
  if (!skipRemote && !(await confirmWithPayfast(config.validateUrl, itnParamString(entries)))) {
    console.warn("[payfast-itn] Payfast did not confirm ITN", { order: order.order_id });
    return new NextResponse("Not confirmed", { status: 400 });
  }

  // Already processed? Acknowledge so Payfast stops retrying.
  if (order.status === "paid") return new NextResponse("OK", { status: 200 });

  const paymentStatus = (data.payment_status ?? "").toUpperCase();
  const audit = {
    raw_payload: data as unknown as Json,
    payfast_payment_id: data.pf_payment_id ?? null,
    payfast_signature: data.signature ?? null,
  };

  if (paymentStatus === "COMPLETE") {
    // Real money was received – honour it even if the user hit "cancel" earlier.
    const { error: orderError } = await admin
      .from("orders")
      .update({ ...audit, status: "paid" })
      .eq("id", order.id)
      .neq("status", "paid");
    if (orderError) {
      console.error("[payfast-itn] order update failed", orderError);
      return new NextResponse("Error", { status: 500 }); // Payfast will retry
    }

    if (order.user_id) {
      const { error: enrolError } = await admin.from("enrollments").upsert(
        {
          user_id: order.user_id,
          course_id: order.course_id,
          status: "active",
          source: "payfast",
          payment_reference: data.pf_payment_id ?? order.order_id,
          paid_at: new Date().toISOString(),
          amount_zar: order.amount_zar,
        },
        { onConflict: "user_id,course_id" }
      );
      if (enrolError) {
        console.error("[payfast-itn] enrolment failed", enrolError);
        // Roll the order back to pending so the retry processes it again.
        await admin.from("orders").update({ status: "pending" }).eq("id", order.id);
        return new NextResponse("Error", { status: 500 });
      }
    } else {
      console.warn("[payfast-itn] paid order has no user (account deleted?)", { order: order.order_id });
    }

    return new NextResponse("OK", { status: 200 });
  }

  // CANCELLED / FAILED / anything else: record it, never grant access.
  await admin
    .from("orders")
    .update({ ...audit, status: paymentStatus === "CANCELLED" ? "cancelled" : "failed" })
    .eq("id", order.id)
    .neq("status", "paid");

  return new NextResponse("OK", { status: 200 });
}
