"use server";

import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient, getUser } from "@/lib/supabase/server";
import { getPayfastConfig } from "@/lib/payfast/config";
import {
  formatPayfastAmount,
  generateCheckoutSignature,
  generateOrderId,
  PAYFAST_CHECKOUT_FIELD_ORDER,
  type PayfastCheckoutData,
} from "@/lib/payfast/signature";

export type CreateOrderResult =
  | { ok: true; processUrl: string; fields: [string, string][]; orderId: string }
  | { ok: false; error: string; redirectTo?: string };

const inputSchema = z.object({ courseSlug: z.string().min(1).max(100) });

/**
 * Creates a pending order and returns the signed Payfast form fields.
 * The browser then POSTs those fields to Payfast's hosted checkout.
 *
 * Price is ALWAYS read from the database – never trusted from the client.
 */
export async function createPayfastOrder(input: { courseSlug: string }): Promise<CreateOrderResult> {
  const parsed = inputSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Unknown course." };

  const user = await getUser();
  if (!user) return { ok: false, error: "Please log in first.", redirectTo: `/login?redirect=/checkout/${input.courseSlug}` };

  const supabase = await createClient();
  const { data: course } = await supabase
    .from("courses")
    .select("id, slug, title, price_zar, is_free")
    .eq("slug", parsed.data.courseSlug)
    .maybeSingle();
  if (!course) return { ok: false, error: "Unknown course." };
  if (course.is_free || course.price_zar <= 0) return { ok: false, error: "This course is free.", redirectTo: `/courses/${course.slug}` };

  const { data: existing } = await supabase
    .from("enrollments")
    .select("id")
    .eq("user_id", user.id)
    .eq("course_id", course.id)
    .eq("status", "active")
    .maybeSingle();
  if (existing) return { ok: false, error: "You already have this course.", redirectTo: `/courses/${course.slug}` };

  let config: ReturnType<typeof getPayfastConfig>;
  try {
    config = getPayfastConfig();
  } catch (e) {
    console.error(e);
    return { ok: false, error: "Payments aren't set up yet. Please try again later." };
  }

  const { data: profile } = await supabase.from("profiles").select("full_name").eq("id", user.id).maybeSingle();

  // Insert the pending order (service role – orders are not user-writable).
  // Retry on the rare MAI-YYYYMMDD-XXXX collision.
  const admin = createAdminClient();
  let orderId = "";
  for (let attempt = 0; attempt < 5; attempt++) {
    orderId = generateOrderId();
    const { error } = await admin.from("orders").insert({
      order_id: orderId,
      user_id: user.id,
      course_id: course.id,
      amount_zar: course.price_zar,
      status: "pending",
    });
    if (!error) break;
    if (error.code !== "23505" || attempt === 4) {
      console.error("Order insert failed", error);
      return { ok: false, error: "Couldn't start checkout. Please try again." };
    }
  }

  // NOTE: Payfast processes ZAR only, so there is no "currency" form field –
  // adding unknown fields would break the signature. All amounts are rand.
  const data: PayfastCheckoutData = {
    merchant_id: config.merchantId,
    merchant_key: config.merchantKey,
    return_url: `${config.returnUrl}?order=${orderId}`,
    cancel_url: `${config.cancelUrl}?order=${orderId}`,
    notify_url: config.notifyUrl,
    name_first: profile?.full_name?.split(" ")[0]?.slice(0, 100) || undefined,
    email_address: user.email ?? undefined,
    m_payment_id: orderId,
    amount: formatPayfastAmount(course.price_zar),
    item_name: `MAI Academy: ${course.title}`.slice(0, 100),
    item_description: `Lifetime access to the ${course.title} online course (order ${orderId})`.slice(0, 255),
    custom_str1: course.slug,
  };

  const signature = generateCheckoutSignature(data, config.passphrase);

  const fields: [string, string][] = PAYFAST_CHECKOUT_FIELD_ORDER.filter((k) => data[k] !== undefined && data[k] !== "").map((k) => [
    k,
    String(data[k]),
  ]);
  fields.push(["signature", signature]);

  return { ok: true, processUrl: config.processUrl, fields, orderId };
}

/** Called from /checkout/cancel – marks the user's own pending order as cancelled. */
export async function cancelPendingOrder(orderId: string) {
  if (!/^MAI-\d{8}-\d{4}$/.test(orderId)) return;
  const user = await getUser();
  if (!user) return;
  await createAdminClient()
    .from("orders")
    .update({ status: "cancelled" })
    .eq("order_id", orderId)
    .eq("user_id", user.id)
    .eq("status", "pending");
}
