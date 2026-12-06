import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Globe, MapPin, Users } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { EventRegistrationForm } from "@/components/events/event-registration-form";
import { formatEventDate, formatRand, setupDay, upcoming } from "@/lib/events";

export const metadata: Metadata = {
  title: "WhatsApp Lead System Setup Day – Cape Town",
  description:
    "One in-person day in Cape Town: we set up your full WhatsApp lead system on your phone and build your one-page lead website, live before you leave.",
};

export const revalidate = 3600;

const included = [
  "Your full WhatsApp lead system, set up on your own phone: lead form, AI confirmation message and instant notifications",
  "Follow-up messages that turn enquiries into booked jobs",
  "Quotes from a photo, and automatic Google review requests",
  "Your AI Rules card for WhatsApp's built-in AI",
  "A one-page lead website – live before you leave, on your own .co.za domain",
  "Workbook and templates, plus our online courses as a bonus",
  "A 30-day check-in call to see how many leads came in",
];

export default function SetupDayPage() {
  const dates = upcoming(setupDay.dates);
  const options = dates.map((d) => ({
    value: d.start,
    label: `${formatEventDate(d.start)}${d.seatsLeft === 0 ? " – full" : d.seatsLeft !== undefined ? ` – ${d.seatsLeft} seats left` : ""}`,
    disabled: d.seatsLeft === 0,
  }));
  const anyOpen = options.some((o) => !o.disabled);

  return (
    <>
      <section className="bg-gradient-to-br from-[#0b63bf] to-[#084b91] text-white">
        <div className="container py-12 sm:py-16">
          <p className="inline-flex rounded-full bg-white/15 px-3 py-1 text-sm font-semibold">
            In person · {setupDay.venueArea} · Max {setupDay.maxSeats} people
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            One day. Your WhatsApp lead system and website – done.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/90 sm:text-xl">
            Bring your phone. We set it all up with you, step by step, and you walk out with it working – no notes to figure
            out later.
          </p>
        </div>
      </section>

      <div className="container grid gap-12 py-12 lg:grid-cols-[1fr_420px]">
        <div className="space-y-10">
          <section aria-labelledby="inc-h">
            <h2 id="inc-h" className="text-2xl font-bold">
              What you leave with
            </h2>
            <ul className="mt-6 space-y-3">
              {included.map((i) => (
                <li key={i} className="flex gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="day-h" className="grid gap-4 sm:grid-cols-3">
            <h2 id="day-h" className="sr-only">
              The day
            </h2>
            <div className="rounded-xl border p-5">
              <MapPin className="h-6 w-6 text-primary" aria-hidden="true" />
              <h3 className="mt-3 font-semibold">Where</h3>
              <p className="mt-1 text-sm text-muted-foreground">{setupDay.venueArea}. Exact venue in your confirmation.</p>
            </div>
            <div className="rounded-xl border p-5">
              <Users className="h-6 w-6 text-primary" aria-hidden="true" />
              <h3 className="mt-3 font-semibold">Small group</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Max {setupDay.maxSeats} people, {setupDay.hours}. Tea and lunch included.
              </p>
            </div>
            <div className="rounded-xl border p-5">
              <Globe className="h-6 w-6 text-primary" aria-hidden="true" />
              <h3 className="mt-3 font-semibold">Your website</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Built in the afternoon. We send a short form a week before to collect your photos and details.
              </p>
            </div>
          </section>

          <section aria-labelledby="care-h" className="rounded-xl border bg-[#f5f9ff] p-6">
            <h2 id="care-h" className="text-xl font-bold">
              After the day: Lead System Care (optional)
            </h2>
            <p className="mt-2 text-muted-foreground">
              Your first month is free. After that, {formatRand(setupDay.careMonthlyZar)}/month keeps your website hosted, secure
              and backed up, renews your domain, includes 2 small edits a month and a 20-minute check-in every month on how
              your leads are doing. Month-to-month – cancel any time.
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              <strong className="text-foreground">You own your domain and content.</strong> If you don&apos;t continue, we hand
              over your website files and domain details. The site goes offline at the end of your free month unless you host
              it elsewhere.
            </p>
          </section>

          <section aria-labelledby="faq-h">
            <h2 id="faq-h" className="text-2xl font-bold">
              Questions
            </h2>
            <Accordion type="single" collapsible className="mt-4">
              <AccordionItem value="ai">
                <AccordionTrigger>WhatsApp has free AI now. Why pay for this?</AccordionTrigger>
                <AccordionContent>
                  The AI only replies. We set up the whole system around it – every enquiry captured, follow-ups, quotes, reviews
                  and a website – and we set rules so the AI never quotes the wrong price. One or two recovered jobs usually
                  cover the day.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="bring">
                <AccordionTrigger>What do I need to bring?</AccordionTrigger>
                <AccordionContent>
                  Your phone (charged, with WhatsApp Business installed), your charger, and a laptop if you have one. Not
                  essential – everything works on a phone.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="pay">
                <AccordionTrigger>How do I pay?</AccordionTrigger>
                <AccordionContent>
                  Reserve your seat with the form. Within one working day we WhatsApp you a secure Payfast payment link (card,
                  Instant EFT and more). Your seat is confirmed once payment is received.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="cancel">
                <AccordionTrigger>What if I can&apos;t make it?</AccordionTrigger>
                <AccordionContent>
                  Cancel up to 7 days before the day for a full refund. After that, we&apos;ll move you to a later date at no
                  cost. See our{" "}
                  <Link href="/terms" className="font-medium text-primary underline">
                    Terms
                  </Link>
                  .
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="not-sure">
                <AccordionTrigger>Not sure it&apos;s for me?</AccordionTrigger>
                <AccordionContent>
                  Join the{" "}
                  <Link href="/workshop" className="font-medium text-primary underline">
                    free live workshop
                  </Link>{" "}
                  first. You&apos;ll build part of the system and see how we work.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </section>
        </div>

        <aside aria-labelledby="reserve-h" className="h-fit rounded-xl border bg-white p-6 shadow-sm lg:sticky lg:top-24">
          <h2 id="reserve-h" className="text-xl font-bold">
            {anyOpen ? "Reserve your seat" : "Next dates coming soon"}
          </h2>
          <p className="mt-2">
            <span className="text-3xl font-bold">{formatRand(setupDay.priceZar)}</span>
            {setupDay.regularPriceZar && setupDay.regularPriceZar > setupDay.priceZar && (
              <span className="ml-2 text-muted-foreground line-through">{formatRand(setupDay.regularPriceZar)}</span>
            )}
          </p>
          <p className="mb-5 mt-1 text-sm text-muted-foreground">
            {setupDay.priceNote} Website included. Pay securely with Payfast.
          </p>
          <EventRegistrationForm
            eventType="setup_day"
            dateOptions={anyOpen ? options : []}
            submitLabel={anyOpen ? "Reserve my seat" : "Tell me the next date"}
            successTitle={anyOpen ? "Seat reserved – payment link on its way" : "You're on the list"}
            successText={
              anyOpen
                ? "We'll WhatsApp you a secure Payfast payment link within one working day. Your seat is confirmed once payment is received."
                : "We'll WhatsApp you as soon as the next Setup Day date is set."
            }
          />
        </aside>
      </div>
    </>
  );
}
