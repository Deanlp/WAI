"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { FormField } from "@/components/auth/form-field";
import { receptionistWaitlistSchema, type ReceptionistWaitlistValues } from "@/lib/validation";
import { MISSED_CALLS, RECEPTIONIST_TRADES } from "@/lib/receptionist";
import { joinReceptionistWaitlist } from "@/app/(studio)/studio/ai-receptionist/actions";

export const WAITLIST_SUCCESS_TEXT =
  "You're on the waitlist. We'll be in touch by email or on your mobile when it's your turn to try it.";

/** POPIA s18: tell people what the details are for, next to the form. */
export const WAITLIST_PURPOSE_TEXT =
  "We'll only use these details to contact you about the AI receptionist launch, invite you to try it, and understand what businesses like yours need from it. We won't sell them or add you to other mailing lists.";

const fieldClass =
  "flex w-full rounded-md border border-input bg-background px-3 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const errorClass = "text-sm font-medium text-destructive";

export function ReceptionistWaitlistForm() {
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const doneRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ReceptionistWaitlistValues>({
    resolver: zodResolver(receptionistWaitlistSchema),
    defaultValues: { website: "", wants: "", tradeOther: "" },
  });
  const trade = watch("trade");

  useEffect(() => {
    if (done) doneRef.current?.focus();
  }, [done]);

  async function onSubmit(values: ReceptionistWaitlistValues) {
    setError(null);
    const res = await joinReceptionistWaitlist(values);
    if (!res.ok) return setError(res.error);
    setDone(true);
  }

  if (done) {
    return (
      <div ref={doneRef} tabIndex={-1} className="outline-none">
        <Alert variant="success" role="status">
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          <AlertTitle>Thanks for joining</AlertTitle>
          <AlertDescription>{WAITLIST_SUCCESS_TEXT}</AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <form method="post" noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {error && (
        <Alert variant="destructive" role="alert">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <FormField id="fullName" label="Your name" autoComplete="name" error={errors.fullName?.message} {...register("fullName")} />
      <FormField
        id="businessName"
        label="Business name"
        autoComplete="organization"
        error={errors.businessName?.message}
        {...register("businessName")}
      />

      <div className="space-y-1.5">
        <Label htmlFor="trade">Your trade</Label>
        <select
          id="trade"
          defaultValue=""
          className={`${fieldClass} h-11`}
          aria-invalid={errors.trade ? true : undefined}
          aria-describedby={errors.trade ? "trade-error" : undefined}
          {...register("trade")}
        >
          <option value="" disabled>
            Choose one
          </option>
          {RECEPTIONIST_TRADES.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
        {errors.trade && (
          <p id="trade-error" className={errorClass} role="alert">
            {errors.trade.message}
          </p>
        )}
      </div>

      {trade === "other" && (
        <FormField
          id="tradeOther"
          label="What's your trade?"
          maxLength={80}
          error={errors.tradeOther?.message}
          {...register("tradeOther")}
        />
      )}

      <FormField
        id="area"
        label="Suburb or city"
        autoComplete="address-level2"
        error={errors.area?.message}
        {...register("area")}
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
        id="mobile"
        label="Mobile number"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        placeholder="+27 82 123 4567"
        hint="A South African mobile number. 082 123 4567 works too."
        error={errors.mobile?.message}
        {...register("mobile")}
      />

      <div className="space-y-1.5">
        <Label htmlFor="missedCalls">Roughly how many calls do you miss a week?</Label>
        <select
          id="missedCalls"
          defaultValue=""
          className={`${fieldClass} h-11`}
          aria-invalid={errors.missedCalls ? true : undefined}
          aria-describedby={errors.missedCalls ? "missedCalls-error" : undefined}
          {...register("missedCalls")}
        >
          <option value="" disabled>
            Choose one
          </option>
          {MISSED_CALLS.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label}
            </option>
          ))}
        </select>
        {errors.missedCalls && (
          <p id="missedCalls-error" className={errorClass} role="alert">
            {errors.missedCalls.message}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="wants">What would you want it to do? (optional)</Label>
        <textarea
          id="wants"
          rows={4}
          maxLength={1000}
          className={`${fieldClass} min-h-[7rem] py-2`}
          aria-invalid={errors.wants ? true : undefined}
          aria-describedby={errors.wants ? "wants-error" : undefined}
          {...register("wants")}
        />
        {errors.wants && (
          <p id="wants-error" className={errorClass} role="alert">
            {errors.wants.message}
          </p>
        )}
      </div>

      {/* Honeypot: hidden from people, tempting to bots. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <p id="waitlist-purpose" className="text-sm text-muted-foreground">
        {WAITLIST_PURPOSE_TEXT}
      </p>

      <div className="space-y-1.5">
        <div className="flex items-start gap-3">
          <input
            id="consent"
            type="checkbox"
            className="mt-0.5 h-5 w-5 shrink-0 rounded border-input accent-primary"
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? "consent-error waitlist-purpose" : "waitlist-purpose"}
            {...register("consent")}
          />
          <label htmlFor="consent" className="text-sm">
            I agree to be contacted about the AI receptionist launch. See our{" "}
            <Link href="/privacy-policy" className="font-medium text-primary underline" target="_blank">
              privacy policy<span className="sr-only"> (opens in a new tab)</span>
            </Link>
            .
          </label>
        </div>
        {errors.consent && (
          <p id="consent-error" className={errorClass} role="alert">
            {errors.consent.message}
          </p>
        )}
      </div>

      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting && <Loader2 className="animate-spin" aria-hidden="true" />}
        Join the waitlist
      </Button>
    </form>
  );
}
