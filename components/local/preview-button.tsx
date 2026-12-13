"use client";

import { useId, useState } from "react";
import { Info } from "lucide-react";

/**
 * A contact button that looks real but does nothing except explain itself.
 * Nothing in the test section dials, messages or opens a map for a business.
 */
export function PreviewButton({
  className,
  children,
  label,
}: {
  className: string;
  children: React.ReactNode;
  /** Short name of the action, e.g. "WhatsApp", for the note. */
  label: string;
}) {
  const [shown, setShown] = useState(false);
  const id = useId();
  return (
    <span className="inline-flex flex-col gap-2">
      <button type="button" className={className} aria-describedby={shown ? id : undefined} onClick={() => setShown(true)}>
        {children}
      </button>
      <span id={id} role="status" className={shown ? "pl-status pl-status-info" : "sr-only"}>
        {shown ? (
          <>
            <Info aria-hidden="true" />
            <span>Preview: the {label} button doesn&apos;t contact anyone yet.</span>
          </>
        ) : null}
      </span>
    </span>
  );
}
