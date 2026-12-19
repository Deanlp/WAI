import type { Metadata } from "next";
import { Check } from "lucide-react";
import { LOCAL, PLANS, PLAN_TERMS, PRICING_FAQ } from "@/lib/local";
import { InterestForm } from "@/components/local/interest-form";

export const metadata: Metadata = { title: "List your business" };

/** Plans and the founding-member reservation form. Prices are draft estimates to test with owners. */
export default function JoinPage() {
  return (
    <>
      <section className="pl-dir-hero" aria-labelledby="join-title">
        <div className="pl-wrap pl-stack">
          <h1 id="join-title">Get found by people in {LOCAL.areaLine}</h1>
          <p style={{ maxWidth: 640 }}>
            A free listing, or a one-page website we build and look after for you. You send the details, we write the page, you approve
            it.
          </p>
        </div>
      </section>

      <section className="pl-section" aria-labelledby="plans">
        <div className="pl-wrap pl-stack">
          <h2 id="plans">Plans</h2>
          <p className="pl-status pl-status-info">Draft prices for testing with business owners. Not final, and nothing is for sale yet.</p>
          <ul className="pl-grid pl-grid-2" role="list" style={{ marginTop: 16 }}>
            {PLANS.map((p) => (
              <li key={p.key} className="pl-card pl-stack">
                <h3>{p.name}</h3>
                <p>
                  <span className="text-2xl font-extrabold pl-num">{p.monthly}</span>
                  <br />
                  <span className="pl-caption">{p.setup}</span>
                </p>
                <p className="pl-small">{p.summary}</p>
                <ul className="pl-small" role="list">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2 py-1">
                      <Check aria-hidden="true" className="mt-1 h-4 w-4 flex-none" />
                      {f}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <p className="pl-small pl-muted">{PLAN_TERMS}</p>
        </div>
      </section>

      <section className="pl-section" aria-labelledby="reserve">
        <div className="pl-wrap pl-grid pl-grid-2">
          <div className="pl-stack">
            <h2 id="reserve">Reserve a founding spot</h2>
            <p>
              Leave your details and we&apos;ll WhatsApp you to talk about your page. There&apos;s nothing to pay now, and you can change your
              mind.
            </p>
            <h3 style={{ marginTop: 24 }}>Questions</h3>
            <div>
              {PRICING_FAQ.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <div>{f.a}</div>
                </details>
              ))}
            </div>
          </div>
          <div className="pl-card">
            <InterestForm />
          </div>
        </div>
      </section>
    </>
  );
}
