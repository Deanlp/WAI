"use server";

import { createAdminClient } from "@/lib/supabase/admin";
import { normaliseSaPhone, studioEnquirySchema, type StudioEnquiryValues } from "@/lib/validation";

export type StudioEnquiryResult = { ok: true } | { ok: false; error: string };

/**
 * Saves a Studio "Book a call" enquiry (same pattern as registerForEvent).
 * Service-role insert into studio_enquiries (RLS on, no policies).
 * Optionally pings STUDIO_NOTIFY_WEBHOOK_URL, falling back to
 * EVENT_NOTIFY_WEBHOOK_URL, so an enquiry is never missed.
 */
export async function submitStudioEnquiry(input: StudioEnquiryValues): Promise<StudioEnquiryResult> {
  const parsed = studioEnquirySchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Please check the form and try again." };
  const v = parsed.data;

  // Honeypot filled → pretend success, store nothing.
  if (v.website) return { ok: true };

  const whatsapp = normaliseSaPhone(v.whatsapp)!;
  const needs = Array.from(new Set(v.needs));
  const row = {
    full_name: v.fullName,
    email: v.email,
    whatsapp,
    business_name: v.businessName || null,
    needs,
    message: v.message || null,
    heard_from: v.heardFrom,
  };

  let admin: ReturnType<typeof createAdminClient>;
  try {
    admin = createAdminClient();
  } catch (e) {
    console.error(e);
    return { ok: false, error: "The form isn't open yet. Please WhatsApp or email us instead." };
  }

  const { error } = await admin.from("studio_enquiries").insert(row);
  if (error) {
    console.error("Studio enquiry insert failed", error);
    return { ok: false, error: "Something went wrong. Please try again in a minute." };
  }

  const hook = process.env.STUDIO_NOTIFY_WEBHOOK_URL || process.env.EVENT_NOTIFY_WEBHOOK_URL;
  if (hook) {
    try {
      await fetch(hook, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ kind: "studio_enquiry", ...row }),
        signal: AbortSignal.timeout(5000),
      });
    } catch (e) {
      // The enquiry is saved; a failed notification mustn't fail the form.
      console.error("Studio enquiry webhook failed", e);
    }
  }

  return { ok: true };
}
