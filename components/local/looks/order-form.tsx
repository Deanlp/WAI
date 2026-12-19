"use client";

import { useId } from "react";
import { PreviewButton } from "@/components/local/preview-button";
import { WhatsAppIcon } from "@/components/local/icons";

/** Order for a date. Kept on the page only: nothing is sent or stored. */
export function OrderForm({ businessName }: { businessName: string }) {
  const dateId = useId();
  const whatId = useId();
  return (
    <section className="lk-card lk-stack" id="order" aria-labelledby="order-h">
      <h2 id="order-h" className="lk-serif lk-h2-story">
        Order for a date
      </h2>
      <div className="lk-stack-sm">
        <label className="lk-label" htmlFor={dateId}>
          Date you need it
        </label>
        <input id={dateId} type="date" className="lk-input" />
      </div>
      <div className="lk-stack-sm">
        <label className="lk-label" htmlFor={whatId}>
          What would you like?
        </label>
        <textarea id={whatId} rows={3} className="lk-input lk-textarea" placeholder="For example, a chocolate cake for 15" />
      </div>
      <PreviewButton className="lk-btn lk-btn-primary lk-pillbtn w-full" label="Ask on WhatsApp">
        <WhatsAppIcon />
        Ask {businessName} on WhatsApp
      </PreviewButton>
    </section>
  );
}
