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
import { studioEnquirySchema, type StudioEnquiryValues } from "@/lib/validation";
import { HEARD_FROM, STUDIO_NEEDS, type StudioNeed } from "@/lib/studio";
import { submitStudioEnquiry } from "@/app/(studio)/studio/book-a-call/actions";

export const SUCCESS_TEXT = "Thanks. I'll WhatsApp you within one working day to set up the call.";

const fieldClass =
  "flex w-full rounded-md border border-input bg-background px-3 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function BookACallForm({ initialNeed }: { initialNeed?: StudioNeed }) {
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<StudioEnquiryValues>({
    resolver: zodResolver(studioEnquirySchema),
    defaultValues: { needs: initialNeed ? [initialNeed] : [], website: "", message: "", businessName: "" },
  });

  async function onSubmit(values: StudioEnquiryValues) {
    setError(null);
    const res = await submitStudioEnquiry(values);
    if (!res.ok) return setError(res.error);
    setDone(true);
  }

  if (done) {
    return (
      <Alert variant="success" role="status">
        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
        <AlertTitle>Got it</AlertTitle>
        <AlertDescription>{SUCCESS_TEXT}</AlertDescription>
      </Alert>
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
        id="email"
        label="Email"
        type="email"
        inputMode="email"
        autoComplete="email"
        error={errors.email?.message}
        {...register("email")}
      />
      <FormField
        id="whatsapp"
        label="WhatsApp number"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        placeholder="082 123 4567"
        hint="I'll WhatsApp you here to set up the call."
        error={errors.whatsapp?.message}
        {...register("whatsapp")}
      />
      <FormField
        id="businessName"
        label="Business name (optional)"
        autoComplete="organization"
        error={errors.businessName?.message}
        {...register("businessName")}
      />

      <fieldset
        className="space-y-2"
        aria-describedby={errors.needs ? "needs-error" : undefined}
        aria-invalid={errors.needs ? true : undefined}
      >
        <legend className="text-sm font-medium leading-none">What do you need?</legend>
        <p className="text-xs text-muted-foreground">Tick as many as you like.</p>
        <div className="grid gap-1 sm:grid-cols-2">
          {STUDIO_NEEDS.map((n) => (
            <label key={n.value} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-md px-1 text-base">
              <input
                type="checkbox"
                value={n.value}
                className="h-5 w-5 shrink-0 rounded border-input accent-primary"
                {...register("needs")}
              />
              {n.label}
            </label>
          ))}
        </div>
        {errors.needs && (
          <p id="needs-error" className="text-sm font-medium text-destructive" role="alert">
            {errors.needs.message}
          </p>
        )}
      </fieldset>

      <div className="space-y-1.5">
        <Label htmlFor="message">A short message (optional)</Label>
        <textarea
          id="message"
          rows={4}
          maxLength={1000}
          placeholder="What's slowing you down at the moment?"
          className={`${fieldClass} min-h-[7rem] py-2`}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "message-error" : undefined}
          {...register("message")}
        />
        {errors.message && (
          <p id="message-error" className="text-sm font-medium text-destructive" role="alert">
            {errors.message.message}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="heardFrom">How did you hear about us?</Label>
        <select
          id="heardFrom"
          defaultValue=""
          className={`${fieldClass} h-11`}
          aria-invalid={errors.heardFrom ? true : undefined}
          aria-describedby={errors.heardFrom ? "heardFrom-error" : undefined}
          {...register("heardFrom")}
        >
          <option value="" disabled>
            Choose one
          </option>
          {HEARD_FROM.map((h) => (
            <option key={h.value} value={h.value}>
              {h.label}
            </option>
          ))}
        </select>
        {errors.heardFrom && (
          <p id="heardFrom-error" className="text-sm font-medium text-destructive" role="alert">
            {errors.heardFrom.message}
          </p>
        )}
      </div>

      {/* Honeypot: hidden from people, tempting to bots. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <p className="text-sm text-muted-foreground">
        I&apos;ll only use your details to reply to you and set up the call. See the{" "}
        <Link href="/privacy-policy" className="font-medium text-primary underline" target="_blank">
          Privacy Policy
        </Link>
        .
      </p>

      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting && <Loader2 className="animate-spin" aria-hidden="true" />}
        Book my call
      </Button>
    </form>
  );
}
