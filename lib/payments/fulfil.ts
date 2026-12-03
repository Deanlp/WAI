import "server-only";
import type { createAdminClient } from "@/lib/supabase/admin";
import type { Json } from "@/lib/supabase/types";

type Admin = ReturnType<typeof createAdminClient>;

export type PaidOrder = { id: string; order_id: string; user_id: string | null; course_id: string; amount_zar: number };

/**
 * Marks an order paid and grants the enrolment (idempotent). Shared by the
 * Payfast ITN handler and demo payments so both follow exactly the same path.
 */
export async function fulfilPaidOrder(
  admin: Admin,
  order: PaidOrder,
  opts: {
    paymentReference: string;
    audit: { raw_payload: Json; payfast_payment_id: string | null; payfast_signature: string | null };
    logPrefix: string;
  }
): Promise<{ ok: true } | { ok: false }> {
  const { error: orderError } = await admin
    .from("orders")
    .update({ ...opts.audit, status: "paid" })
    .eq("id", order.id)
    .neq("status", "paid");
  if (orderError) {
    console.error(`${opts.logPrefix} order update failed`, orderError);
    return { ok: false };
  }

  if (!order.user_id) {
    console.warn(`${opts.logPrefix} paid order has no user (account deleted?)`, { order: order.order_id });
    return { ok: true };
  }

  const { error: enrolError } = await admin.from("enrollments").upsert(
    {
      user_id: order.user_id,
      course_id: order.course_id,
      status: "active",
      source: "payfast",
      payment_reference: opts.paymentReference,
      paid_at: new Date().toISOString(),
      amount_zar: order.amount_zar,
    },
    { onConflict: "user_id,course_id" }
  );
  if (enrolError) {
    console.error(`${opts.logPrefix} enrolment failed`, enrolError);
    // Roll the order back to pending so a retry processes it again.
    await admin.from("orders").update({ status: "pending" }).eq("id", order.id);
    return { ok: false };
  }
  return { ok: true };
}
