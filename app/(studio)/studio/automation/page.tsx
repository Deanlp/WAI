import type { Metadata } from "next";
import { BellRing, CalendarCheck, FileText, Inbox } from "lucide-react";
import { StudioCta, StudioHero, h2Class } from "@/components/studio/sections";
import { fromPriceLabel, studioPricing } from "@/lib/studio";

export const metadata: Metadata = {
  title: "Automation",
  description:
    "Stop typing the same details into three places. Simple automations for enquiries, quotes, invoices and bookings.",
};

const examples = [
  {
    icon: Inbox,
    title: "Enquiry to spreadsheet, with a WhatsApp alert",
    before: "Someone fills in your website form. You find the email that evening and copy the details into your book.",
    after:
      "The details go straight into a spreadsheet and your phone gets a WhatsApp alert with the name, number and what they need.",
  },
  {
    icon: FileText,
    title: "Quote follow-ups",
    before: "You send a quote and hear nothing. You mean to follow up, but the week gets away from you.",
    after: "A friendly follow-up goes out a few days later. If they say yes, you get a message to book the job.",
  },
  {
    icon: BellRing,
    title: "Invoice reminders",
    before: "You chase unpaid invoices by hand, when you remember, and it feels awkward every time.",
    after: "Polite reminders go out on the dates you choose, and stop as soon as the invoice is paid.",
  },
  {
    icon: CalendarCheck,
    title: "Booking confirmations",
    before: "You confirm every booking by hand and still get the odd no-show.",
    after: "The customer gets a confirmation with the date, time and address, and a reminder the day before.",
  },
];

export default function AutomationPage() {
  return (
    <>
      <StudioHero eyebrow="Studio · Automation" title="Stop typing the same details into three places." need="automation">
        <p>
          A customer&apos;s name and number go into WhatsApp, then a quote, then an invoice, then your calendar. Every time
          you retype them, it costs you time, and sometimes a mistake.
        </p>
        <p>
          I connect the tools you already use, so the details are entered once and the next step happens on its own.
        </p>
        <p className="text-base">
          <strong className="text-foreground">{fromPriceLabel(studioPricing.automationFromZar)}</strong>
          {studioPricing.automationFromZar ? " for one automation, set up and handed over. I'll confirm the exact price in a written quote after a short call." : "."}
        </p>
      </StudioHero>

      <section className="border-t" aria-labelledby="examples-heading">
        <div className="container py-16 sm:py-20">
          <h2 id="examples-heading" className={h2Class}>
            Everyday examples
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            These are the kinds of jobs I automate for service businesses. Yours will be a bit different, and that&apos;s
            what the call is for.
          </p>
          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {examples.map((e) => (
              <li key={e.title} className="rounded-xl border bg-card p-6">
                <e.icon className="h-6 w-6 text-primary" strokeWidth={1.75} aria-hidden="true" />
                <h3 className="mt-4 text-xl font-medium">{e.title}</h3>
                <dl className="mt-4 space-y-3">
                  <div>
                    <dt className="text-sm font-medium text-subtle">Now</dt>
                    <dd className="mt-0.5 text-muted-foreground">{e.before}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-foreground">After</dt>
                    <dd className="mt-0.5">{e.after}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t bg-secondary/50" aria-labelledby="tools-heading">
        <div className="container grid gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16">
          <h2 id="tools-heading" className={h2Class}>
            Using what you already have
          </h2>
          <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
            <p>
              Where I can, I use tools you already pay for or that are free: WhatsApp Business, Google Sheets, Gmail, Google
              Calendar and your accounting software.
            </p>
            <p>The accounts stay in your name. I show you how it works and write down what does what.</p>
          </div>
        </div>
      </section>

      <StudioCta need="automation" />
    </>
  );
}
