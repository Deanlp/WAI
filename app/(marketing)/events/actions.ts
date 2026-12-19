"use server";

import { createAdminClient } from "@/lib/supabase/admin";
import { eventRegistrationSchema, normaliseSaPhone, type EventRegistrationValues } from "@/lib/validation";
import { setupDay, upcoming, workshop } from "@/lib/events";

export type RegisterResult = { ok: true; alreadyRegistered?: boolean } | { ok: false; error: string };

/**
 * Saves a workshop or Setup Day registration.
 * The chosen date must be one we're actually offering (from lib/events.ts).
 * Optionally pings EVENT_NOTIFY_WEBHOOK_URL (e.g. a Make.com webhook that
 * emails or WhatsApps you) so a sign-up is never missed.
 */
export async function registerForEvent(input: EventRegistrationValues): Promise<RegisterResult> {
  const parsed = eventRegistrationSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Please check the form and try again." };
  const v = parsed.data;

  // Honeypot filled → pretend success, store nothing.
  if (v.website) return { ok: true };

  const offered = upcoming(v.eventType === "workshop" ? workshop.dates : setupDay.dates);
  const eventStart = v.eventStart ? v.eventStart : null;
  if (eventStart && !offered.some((d) => d.start === eventStart)) {
    return { ok: false, error: "That date is no longer available. Please pick another." };
  }
  if (v.eventType === "setup_day" && eventStart && offered.find((d) => d.start === eventStart)?.seatsLeft === 0) {
    return { ok: false, error: "That Setup Day is full. Please pick another date." };
  }

  const whatsapp = normaliseSaPhone(v.whatsapp)!;

  let admin: ReturnType<typeof createAdminClient>;
  try {
    admin = createAdminClient();
  } catch (e) {
    console.error(e);
    return { ok: false, error: "Registrations aren't open yet. Please WhatsApp or email us instead." };
  }

  const { error } = await admin.from("event_registrations").insert({
    event_type: v.eventType,
    event_start: eventStart,
    full_name: v.fullName,
    email: v.email,
    whatsapp,
    business_name: v.businessName || null,
    business_type: v.businessType,
    area: v.area || null,
    marketing_opt_in: v.marketingOptIn === true,
  });

  if (error) {
    if (error.code === "23505") return { ok: true, alreadyRegistered: true };
    console.error("Event registration insert failed", error);
    return { ok: false, error: "Something went wrong. Please try again in a minute." };
  }

  const hook = process.env.EVENT_NOTIFY_WEBHOOK_URL;
  if (hook) {
    try {
      await fetch(hook, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          event_type: v.eventType,
          event_start: eventStart,
          full_name: v.fullName,
          email: v.email,
          whatsapp,
          business_name: v.businessName || null,
          business_type: v.businessType,
          area: v.area || null,
          marketing_opt_in: v.marketingOptIn === true,
        }),
        signal: AbortSignal.timeout(5000),
      });
    } catch (e) {
      // The registration is saved; a failed notification mustn't fail the sign-up.
      console.error("Event notification webhook failed", e);
    }
  }

  return { ok: true };
}
