import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import { BookACallForm } from "@/components/studio/book-a-call-form";
import { h1Class } from "@/components/studio/sections";
import { siteConfig } from "@/lib/site-config";
import { STUDIO_NEEDS, type StudioNeed } from "@/lib/studio";
import { normaliseSaPhone } from "@/lib/validation";

export const metadata: Metadata = {
  title: "Book a call",
  description: "Book a free 20-minute call about a website or automation for your business.",
};

const whatHappens = [
  "I WhatsApp you within one working day to find a time.",
  "We talk for about 20 minutes, on the phone or a video call.",
  "If I can help, I send you a written quote. If I can't, I'll say so.",
];

export default async function BookACallPage({ searchParams }: { searchParams: Promise<{ need?: string | string[] }> }) {
  const { need } = await searchParams;
  const initialNeed = STUDIO_NEEDS.find((n) => n.value === need)?.value as StudioNeed | undefined;
  const wa = siteConfig.whatsappNumber ? normaliseSaPhone(siteConfig.whatsappNumber) : null;

  return (
    <div className="container grid gap-12 pb-20 pt-12 sm:pt-16 lg:grid-cols-[1fr_480px] lg:gap-16">
      <div>
        <p className="text-sm text-muted-foreground">Studio · Free · 20 minutes</p>
        <h1 className={h1Class}>Book a free 20-minute call</h1>
        <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-muted-foreground">
          Tell me a little about your business and what you need. There&apos;s no obligation and no sales pitch.
        </p>
        <h2 className="mt-10 text-xl font-medium">What happens next</h2>
        <ol className="mt-4 max-w-[34rem] list-decimal space-y-2 pl-5 text-muted-foreground">
          {whatHappens.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ol>
        {wa && (
          <p className="mt-8">
            <a
              href={`https://wa.me/${wa.replace("+", "")}`}
              className="inline-flex min-h-11 items-center gap-2 font-medium text-primary underline underline-offset-2"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Rather WhatsApp us?
            </a>
          </p>
        )}
      </div>

      <section aria-label="Book a call form" className="h-fit rounded-xl border bg-card p-6 shadow-[0_8px_24px_rgba(20,20,20,0.06)]">
        <BookACallForm initialNeed={initialNeed} />
      </section>
    </div>
  );
}
