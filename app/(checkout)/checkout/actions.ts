"use server";

import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient, getUser } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { getPayfastConfig } from "@/lib/payfast/config";
import { fulfilPaidOrder, PAID_ORDER_COLUMNS } from "@/lib/payments/fulfil";
import { isDemoPayments } from "@/lib/payments/mode";
import {
  formatPayfastAmount,
  generateCheckoutSignature,
  generateOrderId,
  PAYFAST_CHECKOUT_FIELD_ORDER,
  type PayfastCheckoutData,
} from "@/lib/payfast/signature";

export type CreateOrderResult =
  | { ok: true; processUrl: string; method: "post" | "get"; fields: [string, string][]; orderId: string }
  | { ok: false; error: string; redirectTo?: string };

const inputSchema = z.object({ courseSlug: z.string().min(1).max(100) });
const kitInputSchema = z.object({ kitSlug: z.string().min(1).max(100) });

type CheckoutProduct = {
  kind: "course" | "kit";
  id: string;
  slug: string;
  priceZar: number;
  itemName: string;
  itemDescription: (orderId: string) => string;
};

/**
 * Creates a pending order for a course or a kit and returns the signed Payfast
 * form fields. The browser then POSTs those fields to Payfast's hosted checkout.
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

  return startCheckout(user, {
    kind: "course",
    id: course.id,
    slug: course.slug,
    priceZar: course.price_zar,
    itemName: `MAI Academy: ${course.title}`,
    itemDescription: (orderId) => `Lifetime access to the ${course.title} online course (order ${orderId})`,
  });
}

/** Same as createPayfastOrder, for a business kit (digital download). */
export async function createKitOrder(input: { kitSlug: string }): Promise<CreateOrderResult> {
  const parsed = kitInputSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Unknown kit." };

  const user = await getUser();
  if (!user)
    return { ok: false, error: "Please log in first.", redirectTo: `/login?redirect=/checkout/kits/${input.kitSlug}` };

  const supabase = await createClient();
  const { data: kit } = await supabase
    .from("kits")
    .select("id, slug, title, price_zar, on_sale")
    .eq("slug", parsed.data.kitSlug)
    .maybeSingle();
  if (!kit) return { ok: false, error: "Unknown kit." };
  if (!kit.on_sale) return { ok: false, error: "This kit isn't on sale yet.", redirectTo: `/kits/${kit.slug}` };

  const { data: existing } = await supabase
    .from("kit_purchases")
    .select("id")
    .eq("user_id", user.id)
    .eq("kit_id", kit.id)
    .maybeSingle();
  if (existing) return { ok: false, error: "You already have this kit.", redirectTo: "/dashboard#my-kits" };

  return startCheckout(user, {
    kind: "kit",
    id: kit.id,
    slug: kit.slug,
    priceZar: kit.price_zar,
    itemName: `Future Forward kit: ${kit.title}`,
    itemDescription: (orderId) => `Digital download: ${kit.title} (order ${orderId})`,
  });
}

async function startCheckout(user: { id: string; email?: string }, product: CheckoutProduct): Promise<CreateOrderResult> {
  const demo = isDemoPayments();
  let config: ReturnType<typeof getPayfastConfig> | null = null;
  if (!demo) {
    try {
      config = getPayfastConfig();
    } catch (e) {
      console.error(e);
      return { ok: false, error: "Payments aren't set up yet. Please try again later." };
    }
  }

  const supabase = await createClient();
  const { data: profile } = await supabase.from("profiles").select("full_name").eq("id", user.id).maybeSingle();

  // Insert the pending order (service role – orders are not user-writable).
  // Retry on the rare MAI-YYYYMMDD-XXXX collision.
  let admin: ReturnType<typeof createAdminClient>;
  try {
    admin = createAdminClient();
  } catch (e) {
    console.error(e);
    return { ok: false, error: "Payments aren't set up yet. Please try again later." };
  }
  let orderId = "";
  for (let attempt = 0; attempt < 5; attempt++) {
    orderId = generateOrderId();
    const { error } = await admin.from("orders").insert({
      order_id: orderId,
      user_id: user.id,
      course_id: product.kind === "course" ? product.id : null,
      kit_id: product.kind === "kit" ? product.id : null,
      amount_zar: product.priceZar,
      status: "pending",
    });
    if (!error) break;
    if (error.code !== "23505" || attempt === 4) {
      console.error("Order insert failed", error);
      return { ok: false, error: "Couldn't start checkout. Please try again." };
    }
  }

  // Demo mode: same pending order, but "pay" on our own demo page instead of Payfast.
  if (!config) return { ok: true, processUrl: "/checkout/demo-pay", method: "get", fields: [["order", orderId]], orderId };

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
    amount: formatPayfastAmount(product.priceZar),
    item_name: product.itemName.slice(0, 100),
    item_description: product.itemDescription(orderId).slice(0, 255),
    custom_str1: product.slug,
    custom_str2: product.kind,
  };

  const signature = generateCheckoutSignature(data, config.passphrase);

  const fields: [string, string][] = PAYFAST_CHECKOUT_FIELD_ORDER.filter((k) => data[k] !== undefined && data[k] !== "").map((k) => [
    k,
    String(data[k]),
  ]);
  fields.push(["signature", signature]);

  return { ok: true, processUrl: config.processUrl, method: "post", fields, orderId };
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

/**
 * DEMO PAYMENTS ONLY (PAYMENT_MODE=demo): the "Complete payment" button on
 * /checkout/demo-pay. Marks the buyer's own pending order paid and unlocks the
 * course through the same fulfilment code as a verified Payfast ITN.
 */
export async function completeDemoPayment(formData: FormData) {
  const orderId = String(formData.get("order") ?? "");
  if (!isDemoPayments() || !/^MAI-\d{8}-\d{4}$/.test(orderId)) redirect("/courses");

  const user = await getUser();
  if (!user) redirect(`/login?redirect=${encodeURIComponent(`/checkout/demo-pay?order=${orderId}`)}`);

  const admin = createAdminClient();
  const { data: order } = await admin
    .from("orders")
    .select(PAID_ORDER_COLUMNS)
    .eq("order_id", orderId)
    .eq("user_id", user.id)
    .maybeSingle();
  if (!order) redirect("/courses");

  if (order.status === "pending") {
    await fulfilPaidOrder(admin, order, {
      paymentReference: `DEMO-${order.order_id}`,
      audit: {
        raw_payload: { demo: true, payment_status: "COMPLETE", confirmed_at: new Date().toISOString() },
        payfast_payment_id: null,
        payfast_signature: null,
      },
      logPrefix: "[demo-payment]",
    });
  }
  redirect(`/checkout/success?order=${order.order_id}`);
}
