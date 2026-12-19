"use client";

import { useId, useState } from "react";
import { AlertCircle, Info } from "lucide-react";
import { localPath } from "@/lib/local";

/**
 * The Pro and Plus enquiry form, as a preview. It checks the fields like the
 * real one will, then says that nothing was sent. It stores nothing and sends
 * nothing anywhere: no customer's details are collected in the test section.
 */
export function DemoEnquiryForm({ businessName }: { businessName: string }) {
  const uid = useId();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const next: Record<string, string> = {};
    if (String(f.get("name") ?? "").trim().length < 2) next.name = "Please enter your name.";
    if (String(f.get("number") ?? "").replace(/\D/g, "").length < 9) next.number = "Please enter a phone number, e.g. 082 123 4567.";
    if (String(f.get("need") ?? "").trim().length < 5) next.need = "Please say briefly what you need.";
    if (!f.get("consent")) next.consent = `Please tick the box so ${businessName} can reply to you.`;
    setErrors(next);
    if (Object.keys(next).length === 0) {
      e.currentTarget.reset();
      setDone(true);
    }
  }

  const err = (key: string) =>
    errors[key] ? (
      <p id={`${uid}-${key}-error`} className="pl-error">
        <AlertCircle aria-hidden="true" />
        {errors[key]}
      </p>
    ) : null;
  const describe = (key: string) => (errors[key] ? `${uid}-${key}-error` : undefined);

  return (
    <form noValidate onSubmit={onSubmit} className="pl-stack" aria-describedby={`${uid}-note`}>
      <p id={`${uid}-note`} className="pl-status pl-status-info">
        <Info aria-hidden="true" />
        <span>Preview: this form doesn&apos;t send yet. Nothing you type is saved or sent.</span>
      </p>
      <div className="pl-field">
        <label htmlFor={`${uid}-name`}>Your name</label>
        <input id={`${uid}-name`} name="name" className="pl-input" autoComplete="name" aria-invalid={errors.name ? true : undefined} aria-describedby={describe("name")} />
        {err("name")}
      </div>
      <div className="pl-field">
        <label htmlFor={`${uid}-number`}>Phone number</label>
        <input id={`${uid}-number`} name="number" type="tel" inputMode="tel" className="pl-input" autoComplete="tel" aria-invalid={errors.number ? true : undefined} aria-describedby={describe("number")} />
        {err("number")}
      </div>
      <div className="pl-field">
        <label htmlFor={`${uid}-need`}>What do you need?</label>
        <textarea id={`${uid}-need`} name="need" className="pl-input" maxLength={1000} aria-invalid={errors.need ? true : undefined} aria-describedby={describe("need")} />
        {err("need")}
      </div>
      <fieldset className="pl-field">
        <legend className="pl-label">How should they reply?</legend>
        <label className="pl-check">
          <input type="radio" name="reply" value="whatsapp" defaultChecked /> WhatsApp
        </label>
        <label className="pl-check">
          <input type="radio" name="reply" value="call" /> A phone call
        </label>
      </fieldset>
      <div className="pl-field">
        <label className="pl-check">
          <input type="checkbox" name="consent" aria-invalid={errors.consent ? true : undefined} aria-describedby={describe("consent")} />
          <span>
            I agree that {businessName} may contact me about this enquiry. See the{" "}
            <a className="pl-link" href={localPath("privacy")}>
              privacy notice
            </a>
            .
          </span>
        </label>
        {err("consent")}
      </div>
      <button type="submit" className="pl-btn pl-btn-call">
        Send enquiry
      </button>
      <div role="status">
        {done && (
          <p className="pl-status pl-status-info">
            <Info aria-hidden="true" />
            <span>That worked. In this preview nothing was sent to {businessName}.</span>
          </p>
        )}
      </div>
    </form>
  );
}
