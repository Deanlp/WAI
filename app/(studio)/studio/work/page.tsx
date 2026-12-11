import type { Metadata } from "next";
import { Placeholder, StudioCta, StudioHero, h2Class } from "@/components/studio/sections";

export const metadata: Metadata = {
  title: "Work",
  description: "What I built for my own business, Happy Home Appliance Repairs in Cape Town.",
};

/*
 * DRAFT case study. Every number is a [placeholder] for Dean to fill in from
 * real records before launch. Don't round up or estimate: published results
 * must be true and provable (CPA s41).
 */

const built = [
  "A website with an enquiry form that sends each enquiry to my phone straight away",
  "An automatic reply, so the customer knows I've seen their message",
  "Follow-up messages that go out after I send a quote",
  "A message that asks happy customers for a Google review",
];

export default function WorkPage() {
  return (
    <>
      <StudioHero eyebrow="Studio · Work" title="The first business I built this for was my own.">
        <p>
          Before I built anything for anyone else, I built it for Happy Home Appliance Repairs, my appliance repair business
          in Cape Town.
        </p>
      </StudioHero>

      <article className="border-t" aria-labelledby="case-heading">
        <div className="container max-w-3xl py-16 sm:py-20">
          <p className="text-sm text-muted-foreground">Case study · Appliance repairs · Cape Town</p>
          <h2 id="case-heading" className={`${h2Class} mt-2`}>
            Happy Home Appliance Repairs
          </h2>

          <h3 className="mt-10 text-xl font-medium">The problem</h3>
          <div className="mt-3 space-y-4 text-muted-foreground">
            <p>
              Customers messaged me while I was halfway through a repair. By the time I answered, some of them had booked
              someone else.
            </p>
            <p>
              The same details went into WhatsApp, then a quote, then an invoice. Quotes went quiet because I didn&apos;t have
              time to follow up. We were getting about <Placeholder>[number]</Placeholder> enquiries a month and I was
              replying in about <Placeholder>[time]</Placeholder>.
            </p>
          </div>

          <h3 className="mt-10 text-xl font-medium">What I built</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
            {built.map((b) => (
              <li key={b}>{b}</li>
            ))}
            <li>
              <Placeholder>[Add or remove items so this matches what you actually use]</Placeholder>
            </li>
          </ul>

          <h3 className="mt-10 text-xl font-medium">The result</h3>
          <dl className="mt-4 grid gap-4 sm:grid-cols-3">
            {[
              { label: "Reply time", value: "[before] → [after]" },
              { label: "Enquiries a month", value: "[before] → [after]" },
              { label: "Admin time saved", value: "[number] hours a week" },
            ].map((r) => (
              <div key={r.label} className="rounded-xl border bg-card p-5">
                <dt className="text-sm text-muted-foreground">{r.label}</dt>
                <dd className="mt-2 text-xl font-medium">
                  <Placeholder>{r.value}</Placeholder>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-muted-foreground">
            <Placeholder>[One or two sentences in your own words about what changed day to day.]</Placeholder>
          </p>
        </div>
      </article>

      <StudioCta title="Want the same for your business?" />
    </>
  );
}
