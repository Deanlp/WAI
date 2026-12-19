"use server";

import { createAdminClient } from "@/lib/supabase/admin";
import {
  RECEPTIONIST_CLIENT_EVENTS,
  normaliseSaMobile,
  receptionistWaitlistSchema,
  type ReceptionistWaitlistValues,
} from "@/lib/validation";

export type WaitlistResult = { ok: true } | { ok: false; error: string };

/**
 * Saves an AI receptionist waitlist sign-up (same pattern as submitStudioEnquiry).
 * Service-role upsert into receptionist_waitlist (RLS on, no policies). Email is
 * unique, so joining again updates the person's details instead of duplicating them.
 * Optionally pings STUDIO_NOTIFY_WEBHOOK_URL, falling back to EVENT_NOTIFY_WEBHOOK_URL.
 */
export async function joinReceptionistWaitlist(input: ReceptionistWaitlistValues): Promise<WaitlistResult> {
  const parsed = receptionistWaitlistSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Please check the form and try again." };
  const v = parsed.data;

  // Honeypot filled → pretend success, store nothing.
  if (v.website) return { ok: true };

  const row = {
    full_name: v.fullName,
    business_name: v.businessName,
    trade: v.trade,
    trade_other: v.trade === "other" ? v.tradeOther || null : null,
    area: v.area,
    email: v.email,
    mobile: normaliseSaMobile(v.mobile)!,
    missed_calls: v.missedCalls,
    wants: v.wants || null,
    consent_at: new Date().toISOString(),
  };

  let admin: ReturnType<typeof createAdminClient>;
  try {
    admin = createAdminClient();
  } catch (e) {
    console.error(e);
    return { ok: false, error: "The waitlist isn't open yet. Please try again later." };
  }

  const { error } = await admin.from("receptionist_waitlist").upsert(row, { onConflict: "email" });
  if (error) {
    console.error("Receptionist waitlist insert failed", error);
    return { ok: false, error: "Something went wrong. Please try again in a minute." };
  }

  // Count the sign-up (no personal data). A failed count mustn't fail the form.
  const { error: countError } = await admin.from("receptionist_events").insert({ kind: "submit" });
  if (countError) console.error("Receptionist submit count failed", countError);

  const hook = process.env.STUDIO_NOTIFY_WEBHOOK_URL || process.env.EVENT_NOTIFY_WEBHOOK_URL;
  if (hook) {
    try {
      await fetch(hook, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ kind: "receptionist_waitlist", ...row }),
        signal: AbortSignal.timeout(5000),
      });
    } catch (e) {
      console.error("Receptionist waitlist webhook failed", e);
    }
  }

  return { ok: true };
}

const SOURCE_RE = /^[a-z_]{1,40}$/;

/**
 * First-party page counts: a page view or a "Join the waitlist" click.
 * Stores only what happened, which button and when. No cookies, IP address,
 * user agent or anything else about the visitor.
 */
export async function trackReceptionistEvent(kind: string, source?: string): Promise<void> {
  if (!(RECEPTIONIST_CLIENT_EVENTS as readonly string[]).includes(kind)) return;
  const safeSource = source && SOURCE_RE.test(source) ? source : null;
  try {
    const admin = createAdminClient();
    const { error } = await admin
      .from("receptionist_events")
      .insert({ kind: kind as (typeof RECEPTIONIST_CLIENT_EVENTS)[number], source: safeSource });
    if (error) console.error("Receptionist event insert failed", error);
  } catch (e) {
    console.error(e);
  }
}
