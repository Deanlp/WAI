"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { FormField } from "@/components/auth/form-field";
import { eventRegistrationSchema, type EventRegistrationValues } from "@/lib/validation";
import { registerForEvent } from "@/app/(marketing)/events/actions";
import type { EventType } from "@/lib/supabase/types";

type Option = { value: string; label: string; disabled?: boolean };

type Props = {
  eventType: EventType;
  dateOptions: Option[];
  submitLabel: string;
  successTitle: string;
  successText: string;
};

export function EventRegistrationForm({ eventType, dateOptions, submitLabel, successTitle, successText }: Props) {
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<{ again: boolean } | null>(null);
  const firstOpen = dateOptions.find((o) => !o.disabled)?.value ?? "";

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<EventRegistrationValues>({
    resolver: zodResolver(eventRegistrationSchema),
    defaultValues: { eventType, eventStart: firstOpen, marketingOptIn: false, website: "" },
  });

  async function onSubmit(values: EventRegistrationValues) {
    setError(null);
    const res = await registerForEvent(values);
    if (!res.ok) return setError(res.error);
    setDone({ again: res.alreadyRegistered === true });
  }

  if (done) {
    return (
      <Alert variant="success">
        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
        <AlertTitle>{done.again ? "You're already on the list" : successTitle}</AlertTitle>
        <AlertDescription>{successText}</AlertDescription>
      </Alert>
    );
  }

  return (
    <form method="post" noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {error && (
        <Alert variant="destructive" role="alert">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      <input type="hidden" {...register("eventType")} />

      {dateOptions.length > 0 ? (
        <div className="space-y-1.5">
          <Label htmlFor="eventStart">Choose a date</Label>
          <select
            id="eventStart"
            className="flex h-11 w-full rounded-md border border-input bg-background px-3 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            {...register("eventStart")}
          >
            {dateOptions.map((o) => (
              <option key={o.value} value={o.value} disabled={o.disabled}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      ) : (
        <input type="hidden" value="" {...register("eventStart")} />
      )}

      <FormField id="fullName" label="Your name" autoComplete="name" error={errors.fullName?.message} {...register("fullName")} />
      <FormField
        id="whatsapp"
        label="WhatsApp number"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        placeholder="082 123 4567"
        hint={eventType === "workshop" ? "I'll send you the link and a reminder here." : "I'll send you the payment link here."}
        error={errors.whatsapp?.message}
        {...register("whatsapp")}
      />
      <FormField
        id="email"
        label="Email"
        type="email"
        inputMode="email"
        autoComplete="email"
        error={errors.email?.message}
        {...register("email")}
      />
      <FormField
        id="businessType"
        label="What kind of business?"
        placeholder="e.g. plumber, hairdresser, car wash"
        error={errors.businessType?.message}
        {...register("businessType")}
      />
      <FormField
        id="businessName"
        label="Business name (optional)"
        autoComplete="organization"
        error={errors.businessName?.message}
        {...register("businessName")}
      />
      <FormField
        id="area"
        label="Suburb or town (optional)"
        autoComplete="address-level2"
        error={errors.area?.message}
        {...register("area")}
      />

      {/* Honeypot: hidden from people, tempting to bots. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div className="space-y-3 rounded-lg border bg-secondary/50 p-4">
        <div className="space-y-1.5">
          <div className="flex items-start gap-3">
            <input
              id="privacyAck"
              type="checkbox"
              className="mt-1 h-5 w-5 shrink-0 rounded border-input accent-primary"
              aria-invalid={errors.privacyAck ? true : undefined}
              aria-describedby={errors.privacyAck ? "privacyAck-error" : undefined}
              {...register("privacyAck")}
            />
            <label htmlFor="privacyAck" className="text-sm text-muted-foreground">
              I understand my details will only be used for this {eventType === "workshop" ? "workshop" : "Setup Day"} and to
              contact me about it. See the{" "}
              <Link href="/privacy-policy" className="font-medium text-primary underline" target="_blank">
                Privacy Policy
              </Link>
              .
            </label>
          </div>
          {errors.privacyAck && (
            <p id="privacyAck-error" className="text-sm font-medium text-destructive" role="alert">
              {errors.privacyAck.message}
            </p>
          )}
        </div>
        <div className="flex items-start gap-3">
          <input
            id="marketingOptIn"
            type="checkbox"
            className="mt-1 h-5 w-5 shrink-0 rounded border-input accent-primary"
            {...register("marketingOptIn")}
          />
          <label htmlFor="marketingOptIn" className="text-sm text-muted-foreground">
            <strong className="text-foreground">Optional:</strong> send me the occasional tip and future dates on WhatsApp or
            email. I can unsubscribe at any time.
          </label>
        </div>
      </div>

      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting && <Loader2 className="animate-spin" aria-hidden="true" />}
        {submitLabel}
      </Button>
    </form>
  );
}
