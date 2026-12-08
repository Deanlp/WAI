import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Globe, MapPin, Users } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { EventRegistrationForm } from "@/components/events/event-registration-form";
import { formatEventDate, formatRand, setupDay, upcoming } from "@/lib/events";

export const metadata: Metadata = {
  title: "Setup Day in Cape Town",
  description:
    "Spend a day with us in Cape Town and leave with your WhatsApp enquiries, follow-ups and reviews set up on your phone, plus a one-page website.",
};

export const revalidate = 3600;

const included = [
  "An enquiry form, an automatic reply, and an alert on your phone when someone gets in touch",
  "Follow-up messages ready to send after every quote",
  "A way to quote from a customer's photo",
  "A message that asks happy customers for a Google review",
  "Clear rules for what WhatsApp's AI may say on your behalf",
  "A one-page website on your own .co.za address, live before you go home",
  "The workbook, the templates and all our online courses",
  "A call 30 days later to see how many enquiries came in",
];

export default function SetupDayPage() {
  const dates = upcoming(setupDay.dates);
  const options = dates.map((d) => ({
    value: d.start,
    label: `${formatEventDate(d.start)}${d.seatsLeft === 0 ? " (full)" : d.seatsLeft !== undefined ? ` (${d.seatsLeft} seats left)` : ""}`,
    disabled: d.seatsLeft === 0,
  }));
  const anyOpen = options.some((o) => !o.disabled);

  return (
    <>
      <section>
        <div className="container pb-4 pt-12 sm:pt-16">
          <p className="text-sm text-muted-foreground">
            <Link href="/courses" className="underline-offset-4 hover:underline">
              Learn
            </Link>{" "}
            / In-person training · {setupDay.venueArea} · {setupDay.maxSeats} people at most
          </p>
          <h1 className="mt-4 max-w-3xl text-[40px] font-medium leading-[1.05] tracking-[-0.02em] sm:text-6xl sm:tracking-[-0.03em]">
            Spend one day with us and leave with it all working
          </h1>
          <p className="mt-6 max-w-[38rem] text-lg leading-relaxed text-muted-foreground sm:text-xl">
            Bring your phone. We set everything up together in the room, including a one-page website. You don&apos;t go
            home with homework.
          </p>
        </div>
      </section>

      <div className="container grid gap-12 py-12 lg:grid-cols-[1fr_420px]">
        <div className="space-y-10">
          <section aria-labelledby="inc-h">
            <h2 id="inc-h" className="text-2xl font-medium tracking-[-0.01em] sm:text-[28px]">
              What you&apos;ll leave with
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
            <div className="rounded-xl border bg-card p-5">
              <MapPin className="h-6 w-6 text-primary" aria-hidden="true" />
              <h3 className="mt-3 font-medium">Where</h3>
              <p className="mt-1 text-sm text-muted-foreground">{setupDay.venueArea}. I&apos;ll send the address when you book.</p>
            </div>
            <div className="rounded-xl border bg-card p-5">
              <Users className="h-6 w-6 text-primary" aria-hidden="true" />
              <h3 className="mt-3 font-medium">How many</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {setupDay.maxSeats} people at most, {setupDay.hours}. Tea and lunch are included.
              </p>
            </div>
            <div className="rounded-xl border bg-card p-5">
              <Globe className="h-6 w-6 text-primary" aria-hidden="true" />
              <h3 className="mt-3 font-medium">Your website</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                We build it in the afternoon. A week before, I&apos;ll send you a short form for your photos and details.
              </p>
            </div>
          </section>

          <section aria-labelledby="care-h" className="rounded-xl border bg-secondary/50 p-6">
            <h2 id="care-h" className="text-xl font-medium">
              After the day: hosting and a monthly check-in (optional)
            </h2>
            <p className="mt-2 text-muted-foreground">
              Your first month of hosting is free. After that it&apos;s {formatRand(setupDay.careMonthlyZar)} a month. That covers
              hosting, security, backups, your domain renewal, two small changes a month, and a 20-minute call each month to
              look at how your enquiries are going. There&apos;s no contract, so you can cancel when you like.
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              <strong className="text-foreground">Your domain and your website belong to you.</strong> If you stop, I&apos;ll
              send you the files and the domain details. The site goes offline at the end of your free month unless you move
              it somewhere else.
            </p>
          </section>

          <section aria-labelledby="faq-h">
            <h2 id="faq-h" className="text-2xl font-medium tracking-[-0.01em] sm:text-[28px]">
              Questions
            </h2>
            <Accordion type="single" collapsible className="mt-4">
              <AccordionItem value="ai">
                <AccordionTrigger>WhatsApp has free AI now. Why would I pay for this?</AccordionTrigger>
                <AccordionContent>
                  The AI answers messages. It doesn&apos;t follow up on quotes, ask for reviews or build you a website, and left
                  on its own it might tell a customer the wrong price. We set it up with limits and put everything else around
                  it. If it gets you one or two extra jobs, it&apos;s paid for itself.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="bring">
                <AccordionTrigger>What should I bring?</AccordionTrigger>
                <AccordionContent>
                  Your phone, charged, with WhatsApp Business on it, and your charger. Bring a laptop if you have one, but you
                  don&apos;t need it.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="pay">
                <AccordionTrigger>How do I pay?</AccordionTrigger>
                <AccordionContent>
                  Fill in the form to hold your seat. Within one working day I&apos;ll WhatsApp you a Payfast link, where you
                  can pay by card or Instant EFT. Your seat is confirmed when the payment comes through.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="cancel">
                <AccordionTrigger>What if I can&apos;t make it?</AccordionTrigger>
                <AccordionContent>
                  Let me know at least 7 days before and I&apos;ll refund you in full. After that, I&apos;ll move you to a later
                  date at no extra cost. The details are in our{" "}
                  <Link href="/terms" className="font-medium text-primary underline">
                    Terms
                  </Link>
                  .
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="not-sure">
                <AccordionTrigger>I&apos;m not sure it&apos;s for me.</AccordionTrigger>
                <AccordionContent>
                  Come to a{" "}
                  <Link href="/workshop" className="font-medium text-primary underline">
                    free live workshop
                  </Link>{" "}
                  first. You&apos;ll see how it works, and you&apos;ll leave with something useful either way.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </section>
        </div>

        <aside aria-labelledby="reserve-h" className="h-fit rounded-xl border bg-card p-6 shadow-[0_8px_24px_rgba(31,27,22,0.06)] lg:sticky lg:top-24">
          <h2 id="reserve-h" className="text-xl font-medium">
            {anyOpen ? "Hold your seat" : "No dates yet"}
          </h2>
          <p className="mt-2">
            <span className="text-3xl font-medium tabular">{formatRand(setupDay.priceZar)}</span>
            {setupDay.regularPriceZar && setupDay.regularPriceZar > setupDay.priceZar && (
              <span className="ml-2 text-muted-foreground line-through">{formatRand(setupDay.regularPriceZar)}</span>
            )}
          </p>
          <p className="mb-5 mt-1 text-sm text-muted-foreground">
            {setupDay.priceNote} The website is included. Pay by card or Instant EFT through Payfast.
          </p>
          <EventRegistrationForm
            eventType="setup_day"
            dateOptions={anyOpen ? options : []}
            submitLabel={anyOpen ? "Hold my seat" : "Let me know"}
            successTitle={anyOpen ? "Your seat is held" : "Thanks, I'll be in touch"}
            successText={
              anyOpen
                ? "I'll WhatsApp you a Payfast payment link within one working day. Your seat is confirmed once you've paid."
                : "I'll WhatsApp you as soon as there's a date."
            }
          />
        </aside>
      </div>
    </>
  );
}
