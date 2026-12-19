import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Placeholder, StudioCta, StudioHero, h2Class } from "@/components/studio/sections";
import { formatRand, setupDay } from "@/lib/events";
import { fromPriceLabel, studioPricing } from "@/lib/studio";

export const metadata: Metadata = {
  title: "Websites",
  description: "A website that brings in enquiries, on your own .co.za address. Built for small South African service businesses.",
};

const included = [
  "Your own .co.za address, registered in your name",
  "An enquiry form that sends the details straight to your phone",
  "A WhatsApp button, so people can message you in one tap",
  "Your services, the areas you cover, your photos and your contact details",
  "Quick to load on a phone and easy on data",
  "A privacy notice for your enquiry form (POPIA)",
  "Linked to your Google Business Profile, so people nearby can find you",
];

const suits = [
  "You get most of your work from WhatsApp, word of mouth or Facebook groups.",
  "You don't have a website, or the one you have doesn't bring in enquiries.",
  "You'd rather spend your time on the work than on building a website.",
];

export default function WebsitesPage() {
  const price = fromPriceLabel(studioPricing.websiteFromZar);
  return (
    <>
      <StudioHero
        eyebrow="Studio · Websites"
        title="A website that brings in enquiries, on your own .co.za address."
        need="website"
      >
        <p>
          Most people who find you will look you up on their phone first. A simple website with a clear way to get in touch
          turns that look into an enquiry, even while you&apos;re on a job.
        </p>
        <p className="text-base">
          <strong className="text-foreground">{price}.</strong>{" "}
          {studioPricing.websiteFromZar ? "That's a one-page site with an enquiry form. I'll confirm the exact price in a written quote after a short call." : "I'll send you a written quote in rand before any work starts."}
        </p>
      </StudioHero>

      <section className="border-t" aria-labelledby="included-heading">
        <div className="container grid gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="included-heading" className={h2Class}>
              What&apos;s included
            </h2>
            <p className="mt-4 text-muted-foreground">
              Up to <Placeholder>[number]</Placeholder> pages. Ready in about <Placeholder>[number]</Placeholder> working days
              once I have your photos and details.
            </p>
          </div>
          <ul className="space-y-3">
            {included.map((i) => (
              <li key={i} className="flex gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <span>{i}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t bg-secondary/50" aria-labelledby="suits-heading">
        <div className="container grid gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16">
          <h2 id="suits-heading" className={h2Class}>
            Who it suits
          </h2>
          <div>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Plumbers, electricians, appliance repairers, salons, car washes, gardeners, tutors. Owner-run businesses with a
              small team.
            </p>
            <ul className="mt-6 divide-y border-y">
              {suits.map((s) => (
                <li key={s} className="py-4">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="care" className="scroll-mt-24 border-t" aria-labelledby="care-heading">
        <div className="container grid gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-sm text-muted-foreground">Optional, after your website is live</p>
            <h2 id="care-heading" className={`${h2Class} mt-2`}>
              Website care
            </h2>
            <p className="mt-4">
              <span className="text-3xl font-medium tabular">{formatRand(setupDay.careMonthlyZar)}</span>
              <span className="text-muted-foreground"> a month. The first month is free.</span>
            </p>
          </div>
          <div className="space-y-4 text-muted-foreground">
            <p>
              That covers hosting, security, backups, your domain renewal, two small changes a month, and a 20-minute call
              each month to look at how your enquiries are going. There&apos;s no contract, so you can cancel when you like.
            </p>
            <p>
              <strong className="text-foreground">Your domain and your website belong to you.</strong> If you stop, I&apos;ll
              send you the files and the domain details. The site goes offline at the end of your free month unless you move
              it somewhere else.
            </p>
            <p className="text-sm">
              The full care terms are in our{" "}
              <Link href="/terms" className="font-medium text-primary underline underline-offset-2">
                Terms
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <StudioCta need="website" />
    </>
  );
}
