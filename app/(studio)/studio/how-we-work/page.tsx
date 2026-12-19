import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Placeholder, StudioCta, StudioHero, h2Class } from "@/components/studio/sections";
import { formatRand, setupDay } from "@/lib/events";
import { fromPriceLabel, studioPricing } from "@/lib/studio";

export const metadata: Metadata = {
  title: "How we work",
  description: "From the first call to handover: what happens, what you own, and how payment works.",
};

const owned = [
  "Your domain (your .co.za address), registered in your name",
  "Your website files, words and photos",
  "The accounts we set up, such as Google and WhatsApp Business, in your name",
  "A short written note of what was built and how it works",
];

export default function HowWeWorkPage() {
  const steps = [
    {
      title: "A free 20-minute call",
      text: (
        <>On the phone or a video call. You tell me what&apos;s slowing you down. I tell you honestly whether I can help.</>
      ),
    },
    {
      title: "A written quote",
      text: (
        <>
          Within <Placeholder>[number]</Placeholder> working days I send you what I&apos;ll build, the price in rand and when
          it&apos;ll be ready. Nothing starts until you accept it.
        </>
      ),
    },
    {
      title: "A deposit to start",
      text: (
        <>
          <Placeholder>[Deposit terms, e.g. part up front and the rest on handover]</Placeholder>. You pay by card or Instant
          EFT through Payfast.
        </>
      ),
    },
    {
      title: "Build and check",
      text: (
        <>
          I build it and show you a working version. You get <Placeholder>[number]</Placeholder> rounds of changes included.
        </>
      ),
    },
    {
      title: "Handover",
      text: (
        <>
          I show you how it all works on your phone and hand over the logins. It&apos;s yours from then on.
        </>
      ),
    },
  ];

  return (
    <>
      <StudioHero eyebrow="Studio · How we work" title="From the first call to handover">
        <p>No jargon and no surprises. Here&apos;s what happens, what you own at the end, and how you pay.</p>
      </StudioHero>

      <section className="border-t" aria-labelledby="steps-heading">
        <div className="container py-16 sm:py-20">
          <h2 id="steps-heading" className={h2Class}>
            The steps
          </h2>
          <ol className="mt-10 max-w-3xl space-y-0 border-l pl-6">
            {steps.map((s, i) => (
              <li key={s.title} className="relative pb-8 last:pb-0">
                <span
                  className="absolute -left-[37px] grid h-6 w-6 place-items-center rounded-full border bg-card font-mono text-xs tabular"
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <h3 className="text-xl font-medium leading-6">{s.title}</h3>
                <p className="mt-2 text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t bg-secondary/50" aria-labelledby="own-heading">
        <div className="container grid gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16">
          <h2 id="own-heading" className={h2Class}>
            What you own
          </h2>
          <ul className="space-y-3">
            {owned.map((o) => (
              <li key={o} className="flex gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <span>{o}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t" aria-labelledby="pay-heading">
        <div className="container grid gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16">
          <h2 id="pay-heading" className={h2Class}>
            Prices and payment
          </h2>
          <div className="space-y-4 text-muted-foreground">
            <ul className="divide-y border-y">
              <li className="flex flex-wrap items-center justify-between gap-x-2 py-1">
                <Link href="/studio/websites" className="inline-flex min-h-11 items-center font-medium text-foreground underline underline-offset-2">
                  Websites
                </Link>
                <span>{fromPriceLabel(studioPricing.websiteFromZar)}</span>
              </li>
              <li className="flex flex-wrap items-center justify-between gap-x-2 py-1">
                <Link href="/studio/automation" className="inline-flex min-h-11 items-center font-medium text-foreground underline underline-offset-2">
                  Automation
                </Link>
                <span>{fromPriceLabel(studioPricing.automationFromZar)}</span>
              </li>
            </ul>
            <p>
              All prices are in rand. A &ldquo;from&rdquo; price is for the simplest version of the job; your written quote
              gives the exact price before any work starts. You pay by card or Instant EFT through Payfast, using a payment link I send you on
              WhatsApp or email.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t bg-secondary/50" aria-labelledby="after-heading">
        <div className="container grid gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16">
          <h2 id="after-heading" className={h2Class}>
            After handover
          </h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              You can look after it yourself, or I can do it for you with Website care: {formatRand(setupDay.careMonthlyZar)} a
              month, with the first month free. That covers hosting, backups, your domain renewal, small changes and a
              monthly check-in call. No contract.
            </p>
            <p>
              <Link href="/studio/websites#care" className="font-medium text-primary underline underline-offset-2">
                Read about Website care
              </Link>
            </p>
          </div>
        </div>
      </section>

      <StudioCta />
    </>
  );
}
