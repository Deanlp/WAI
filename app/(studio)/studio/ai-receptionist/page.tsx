import type { Metadata } from "next";
import { BellRing, CalendarCheck, Clock, MessageCircle, Smartphone, Target } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { h1Class, h2Class } from "@/components/studio/sections";
import { JoinWaitlistButton, TrackReceptionistView } from "@/components/studio/receptionist-tracking";
import { ReceptionistWaitlistForm } from "@/components/studio/receptionist-waitlist-form";
import { brand } from "@/lib/brand";
import { RECEPTIONIST_FAQ, RECEPTIONIST_PATH, WAITLIST_ANCHOR } from "@/lib/receptionist";

const title = "AI receptionist for trades (coming soon)";
const description =
  "An AI receptionist that answers your business calls, takes the customer's details and the job, and books it into your calendar. Join the waitlist.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: RECEPTIONIST_PATH },
  openGraph: {
    title: `${title} | ${brand.studio.name}`,
    description,
    url: RECEPTIONIST_PATH,
    siteName: brand.studio.name,
    locale: "en_ZA",
    type: "website",
    images: [
      {
        url: "/og/ai-receptionist.png",
        width: 1200,
        height: 630,
        alt: "Never miss a job because you couldn't answer the phone. AI receptionist, coming soon.",
      },
    ],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og/ai-receptionist.png"] },
};

const steps = [
  { title: "Forward your number", text: "Forward your business number to the receptionist." },
  {
    title: "It answers the call",
    text: "It answers in a natural voice, asks the right questions, and books the job or takes a message.",
  },
  { title: "You get a summary", text: "You get a WhatsApp or email summary of every call." },
];

const features = [
  { icon: Clock, text: "Answer your calls 24/7" },
  { icon: Target, text: "Qualify the job" },
  { icon: CalendarCheck, text: "Book into Google Calendar or your CRM" },
  { icon: MessageCircle, text: "Send the customer a confirmation" },
  { icon: BellRing, text: "Hand urgent calls to you" },
];

export default function AiReceptionistPage() {
  return (
    <>
      <TrackReceptionistView />

      <section className="container pb-12 pt-12 sm:pb-16 sm:pt-16" aria-labelledby="hero-heading">
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-sm text-muted-foreground">AI receptionist for trades</p>
          <Badge>Coming soon</Badge>
        </div>
        <h1 id="hero-heading" className={h1Class}>
          Never miss a job because you couldn&apos;t answer the phone.
        </h1>
        <p className="mt-6 max-w-[38rem] text-lg leading-relaxed text-muted-foreground">
          An AI receptionist that answers your business calls, takes the customer&apos;s details and the job, and books it
          into your calendar.
        </p>
        <JoinWaitlistButton source="hero" className="mt-8 w-full sm:w-auto" />
      </section>

      <section className="border-t" aria-labelledby="problem-heading">
        <div className="container py-16 sm:py-20">
          <h2 id="problem-heading" className={h2Class}>
            The call you miss is the job you lose
          </h2>
          <div className="mt-6 max-w-[38rem] space-y-4 text-lg leading-relaxed text-muted-foreground">
            <p>
              You can&apos;t answer the phone when you&apos;re on a job, up a ladder or driving. The customer doesn&apos;t
              leave a message. They ring the next business on the list.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t bg-secondary/50" aria-labelledby="how-heading">
        <div className="container py-16 sm:py-20">
          <h2 id="how-heading" className={h2Class}>
            How it works
          </h2>
          <ol className="mt-10 grid gap-6 lg:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-xl border bg-card p-6">
                <span className="font-mono text-sm text-subtle tabular" aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="mt-2 text-xl font-medium">{s.title}</h3>
                <p className="mt-2 text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t" aria-labelledby="features-heading">
        <div className="container py-16 sm:py-20">
          <h2 id="features-heading" className={h2Class}>
            What it can do
          </h2>
          <ul className="mt-8 grid max-w-3xl gap-4 sm:grid-cols-2">
            {features.map((f) => (
              <li key={f.text} className="flex items-start gap-3">
                <f.icon className="mt-0.5 h-5 w-5 shrink-0 text-primary" strokeWidth={1.75} aria-hidden="true" />
                <span>{f.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t bg-secondary/50" aria-labelledby="who-heading">
        <div className="container py-16 sm:py-20">
          <h2 id="who-heading" className={h2Class}>
            Who it&apos;s for
          </h2>
          <p className="mt-4 max-w-[38rem] text-lg leading-relaxed text-muted-foreground">
            Plumbers, electricians, appliance repairers, handymen, pest control, cleaners and other service businesses.
          </p>
        </div>
      </section>

      <section className="border-t" aria-labelledby="whatsapp-heading">
        <div className="container py-12">
          <div className="flex max-w-3xl items-start gap-3 rounded-xl border bg-card p-6">
            <Smartphone className="mt-0.5 h-5 w-5 shrink-0 text-primary" strokeWidth={1.75} aria-hidden="true" />
            <div>
              <h2 id="whatsapp-heading" className="text-lg font-medium">
                Also coming: WhatsApp receptionist
              </h2>
              <p className="mt-1 text-muted-foreground">We&apos;re piloting a WhatsApp version first.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t bg-secondary/50" aria-labelledby="faq-heading">
        <div className="container py-16 sm:py-20">
          <h2 id="faq-heading" className={h2Class}>
            Questions
          </h2>
          <Accordion type="single" collapsible className="mt-6 max-w-3xl">
            {RECEPTIONIST_FAQ.map((f, i) => (
              <AccordionItem key={f.q} value={`faq-${i}`}>
                <AccordionTrigger className="min-h-11 text-base">{f.q}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section
        id={WAITLIST_ANCHOR}
        className="scroll-mt-20 border-t"
        aria-labelledby="waitlist-heading"
      >
        <div className="container grid gap-10 py-16 sm:py-20 lg:grid-cols-[1fr_480px] lg:gap-16">
          <div>
            <h2 id="waitlist-heading" className={h2Class}>
              Join the waitlist
            </h2>
            <p className="mt-4 max-w-[34rem] text-lg leading-relaxed text-muted-foreground">
              Tell us a little about your business. We&apos;re inviting waitlist members in stages, and joining is free
              and commits you to nothing.
            </p>
          </div>
          <div className="h-fit rounded-xl border bg-card p-6 shadow-[0_8px_24px_rgba(20,20,20,0.06)]">
            <ReceptionistWaitlistForm />
          </div>
        </div>
      </section>
    </>
  );
}
