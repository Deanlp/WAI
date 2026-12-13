"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { localInterestSchema, type LocalInterestValues } from "@/lib/validation";
import { INTEREST_CATEGORIES, INTEREST_PLANS, INTEREST_SUBURBS, LOCAL, localPath } from "@/lib/local";
import { reserveLocalSpot } from "@/app/(local)/local/(directory)/join/actions";

/** POPIA s18: say what the details are for, next to the form. */
export const INTEREST_PURPOSE_TEXT = `We'll only use these details to contact you about a founding-member spot on ${LOCAL.name} and to set up your page if you go ahead. We won't sell them or add you to other lists.`;

type Field = keyof LocalInterestValues;

export function InterestForm() {
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const doneRef = useRef<HTMLDivElement>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LocalInterestValues>({
    resolver: zodResolver(localInterestSchema),
    defaultValues: { website: "", email: "", message: "", plan: "not_sure" },
  });

  useEffect(() => {
    if (done) doneRef.current?.focus();
  }, [done]);

  async function onSubmit(values: LocalInterestValues) {
    setError(null);
    const res = await reserveLocalSpot(values);
    if (!res.ok) return setError(res.error);
    setDone(true);
  }

  if (done) {
    return (
      <div ref={doneRef} tabIndex={-1} className="pl-status pl-status-ok" role="status">
        <CheckCircle2 aria-hidden="true" />
        <span>Thanks, your spot is reserved. We&apos;ll WhatsApp you to talk about your page. There&apos;s nothing to pay yet.</span>
      </div>
    );
  }

  const err = (f: Field) =>
    errors[f]?.message ? (
      <p id={`${f}-error`} className="pl-error" role="alert">
        <AlertCircle aria-hidden="true" />
        {errors[f]?.message}
      </p>
    ) : null;
  const a11y = (f: Field, hint?: string) => ({
    "aria-invalid": errors[f] ? true : undefined,
    "aria-describedby": [hint, errors[f] ? `${f}-error` : null].filter(Boolean).join(" ") || undefined,
  });

  return (
    <form method="post" noValidate onSubmit={handleSubmit(onSubmit)} className="pl-stack">
      {error && (
        <p className="pl-status pl-status-err" role="alert">
          <AlertCircle aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
      <div className="pl-field">
        <label htmlFor="businessName">Business name</label>
        <input id="businessName" className="pl-input" autoComplete="organization" {...a11y("businessName")} {...register("businessName")} />
        {err("businessName")}
      </div>
      <div className="pl-field">
        <label htmlFor="fullName">Your name</label>
        <input id="fullName" className="pl-input" autoComplete="name" {...a11y("fullName")} {...register("fullName")} />
        {err("fullName")}
      </div>
      <div className="pl-field">
        <label htmlFor="mobile">WhatsApp number</label>
        <span id="mobile-hint" className="pl-hint">
          A South African mobile number, e.g. 082 123 4567.
        </span>
        <input id="mobile" type="tel" inputMode="tel" className="pl-input" autoComplete="tel" {...a11y("mobile", "mobile-hint")} {...register("mobile")} />
        {err("mobile")}
      </div>
      <div className="pl-field">
        <label htmlFor="email">Email (optional)</label>
        <input id="email" type="email" inputMode="email" className="pl-input" autoComplete="email" {...a11y("email")} {...register("email")} />
        {err("email")}
      </div>
      <div className="pl-field">
        <label htmlFor="category">What does your business do?</label>
        <select id="category" defaultValue="" className="pl-input" {...a11y("category")} {...register("category")}>
          <option value="" disabled>
            Choose one
          </option>
          {INTEREST_CATEGORIES.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>
        {err("category")}
      </div>
      <div className="pl-field">
        <label htmlFor="suburb">Where do you work?</label>
        <select id="suburb" defaultValue="" className="pl-input" {...a11y("suburb")} {...register("suburb")}>
          <option value="" disabled>
            Choose one
          </option>
          {INTEREST_SUBURBS.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
        {err("suburb")}
      </div>
      <div className="pl-field">
        <label htmlFor="plan">Which plan interests you?</label>
        <select id="plan" className="pl-input" {...a11y("plan")} {...register("plan")}>
          {INTEREST_PLANS.map((p) => (
            <option key={p.value} value={p.value}>
              {p.label}
            </option>
          ))}
        </select>
        {err("plan")}
      </div>
      <div className="pl-field">
        <label htmlFor="message">Anything we should know? (optional)</label>
        <textarea id="message" className="pl-input" maxLength={1000} {...a11y("message")} {...register("message")} />
        {err("message")}
      </div>

      {/* Honeypot: hidden from people, tempting to bots. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <p id="interest-purpose" className="pl-small pl-muted">
        {INTEREST_PURPOSE_TEXT}
      </p>
      <div className="pl-field">
        <label className="pl-check">
          <input type="checkbox" {...a11y("consent", "interest-purpose")} {...register("consent")} />
          <span>
            Yes, {LOCAL.name} may contact me by WhatsApp about this reservation. See the{" "}
            <a className="pl-link" href={localPath("privacy")}>
              privacy notice
            </a>
            .
          </span>
        </label>
        {err("consent")}
      </div>
      <button type="submit" className="pl-btn pl-btn-brand" disabled={isSubmitting}>
        {isSubmitting && <Loader2 className="animate-spin" aria-hidden="true" />}
        Reserve a founding spot
      </button>
    </form>
  );
}
