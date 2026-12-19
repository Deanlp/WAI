"use client";

import { useId, useState } from "react";
import { PreviewButton } from "@/components/local/preview-button";
import { WhatsAppIcon } from "@/components/local/icons";

/** "Get a price in three taps": picks are kept on the page only; nothing is sent or stored. */
export function QuoteHelper({ jobs, kinds }: { jobs: string[]; kinds: { label: string; price?: string }[] }) {
  const [job, setJob] = useState(0);
  const [kind, setKind] = useState(0);
  const suburbId = useId();
  return (
    <div className="lk-card lk-stack" id="price">
      <h2 className="lk-h2">Get a price in three taps</h2>
      <fieldset className="lk-stack-sm">
        <legend className="lk-label">1. What needs doing?</legend>
        <div className="lk-chips">
          {jobs.map((j, i) => (
            <button key={j} type="button" className="lk-chip" aria-pressed={i === job} onClick={() => setJob(i)}>
              {j}
            </button>
          ))}
        </div>
      </fieldset>
      {kinds.length > 1 && (
        <fieldset className="lk-stack-sm">
          <legend className="lk-label">2. Repair or service?</legend>
          <div className="grid grid-cols-2 gap-2">
            {kinds.map((k, i) => (
              <button key={k.label} type="button" className="lk-choice" aria-pressed={i === kind} onClick={() => setKind(i)}>
                <span className="block font-semibold">{k.label}</span>
                {k.price && <span className="block text-sm font-normal">{k.price}</span>}
              </button>
            ))}
          </div>
        </fieldset>
      )}
      <div className="lk-stack-sm">
        <label className="lk-label" htmlFor={suburbId}>
          {kinds.length > 1 ? "3." : "2."} Your suburb
        </label>
        <input id={suburbId} className="lk-input" autoComplete="address-level2" placeholder="For example, Pinelands" />
      </div>
      <PreviewButton className="lk-btn lk-btn-act w-full" label="Send on WhatsApp">
        <WhatsAppIcon />
        Send on WhatsApp
      </PreviewButton>
      <p className="lk-note">On a live page this opens WhatsApp with your answers typed in. Nothing is stored here.</p>
    </div>
  );
}
