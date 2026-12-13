"use server";

import { createAdminClient } from "@/lib/supabase/admin";
import { localInterestSchema, normaliseSaMobile, type LocalInterestValues } from "@/lib/validation";

export type InterestResult = { ok: true } | { ok: false; error: string };

/**
 * Saves a founding-member reservation from /local/join (same pattern as
 * joinReceptionistWaitlist). Service-role upsert into local_interest (RLS on,
 * no policies). Mobile is unique, so reserving again updates the details.
 * Optionally pings LOCAL_NOTIFY_WEBHOOK_URL, falling back to EVENT_NOTIFY_WEBHOOK_URL.
 *
 * Until supabase/migrations/20261214000000_local_interest.sql is applied, the
 * insert fails and the visitor sees a friendly "not open yet" message.
 */
export async function reserveLocalSpot(input: LocalInterestValues): Promise<InterestResult> {
  const parsed = localInterestSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Please check the form and try again." };
  const v = parsed.data;

  // Honeypot filled → pretend success, store nothing.
  if (v.website) return { ok: true };

  const row = {
    business_name: v.businessName,
    full_name: v.fullName,
    mobile: normaliseSaMobile(v.mobile)!,
    email: v.email || null,
    category: v.category,
    suburb: v.suburb,
    plan_interest: v.plan,
    message: v.message || null,
    consent_at: new Date().toISOString(),
  };

  let admin: ReturnType<typeof createAdminClient>;
  try {
    admin = createAdminClient();
  } catch (e) {
    console.error(e);
    return { ok: false, error: "Reservations aren't open yet. Please try again later." };
  }

  const { error } = await admin.from("local_interest").upsert(row, { onConflict: "mobile" });
  if (error) {
    console.error("Local interest insert failed", error);
    return { ok: false, error: "Reservations aren't open yet. Please try again later." };
  }

  const hook = process.env.LOCAL_NOTIFY_WEBHOOK_URL || process.env.EVENT_NOTIFY_WEBHOOK_URL;
  if (hook) {
    try {
      await fetch(hook, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ kind: "local_interest", ...row }),
        signal: AbortSignal.timeout(5000),
      });
    } catch (e) {
      console.error("Local interest webhook failed", e);
    }
  }

  return { ok: true };
}
