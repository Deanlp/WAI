import "server-only";
import type { createAdminClient } from "@/lib/supabase/admin";
import type { Json } from "@/lib/supabase/types";

type Admin = ReturnType<typeof createAdminClient>;

/** An order is for exactly one product: a course or a kit (orders_one_product_chk). */
export type PaidOrder = {
  id: string;
  order_id: string;
  user_id: string | null;
  course_id: string | null;
  kit_id: string | null;
  amount_zar: number;
};

/** Columns every caller selects before calling fulfilPaidOrder. */
export const PAID_ORDER_COLUMNS = "id, order_id, user_id, course_id, kit_id, amount_zar, status" as const;

/**
 * Marks an order paid and grants what was bought (idempotent): an enrolment
 * for a course, or a kit_purchases row for a business kit. Shared by the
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

  if (order.kit_id) {
    const { error: kitError } = await admin.from("kit_purchases").upsert(
      {
        user_id: order.user_id,
        kit_id: order.kit_id,
        order_id: order.order_id,
        amount_zar: order.amount_zar,
        purchased_at: new Date().toISOString(),
      },
      { onConflict: "user_id,kit_id", ignoreDuplicates: true }
    );
    if (kitError) {
      console.error(`${opts.logPrefix} kit purchase failed`, kitError);
      await admin.from("orders").update({ status: "pending" }).eq("id", order.id);
      return { ok: false };
    }
    return { ok: true };
  }

  if (!order.course_id) {
    console.error(`${opts.logPrefix} paid order has no product`, { order: order.order_id });
    await admin.from("orders").update({ status: "pending" }).eq("id", order.id);
    return { ok: false };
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
