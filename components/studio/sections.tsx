import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { bookACallHref, type StudioNeed } from "@/lib/studio";

export const h1Class =
  "mt-4 max-w-3xl font-display text-[38px] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-[52px] lg:text-[60px]";
export const h2Class = "font-display text-[28px] font-bold leading-[1.1] tracking-[-0.02em] sm:text-[36px]";

/** The hand-drawn underline (lemon on ink, side accent on paper) under one phrase per headline (draws once). */
export function Mark({ children }: { children: React.ReactNode }) {
  return (
    <span className="wai-mark">
      {children}
      <svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true">
        <path d="M3 14 C 50 6, 120 4, 197 10" />
      </svg>
    </span>
  );
}

/** Page intro used on every Studio page. */
export function StudioHero({
  eyebrow,
  title,
  children,
  need,
  ctaLabel = "Book a call",
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
  need?: StudioNeed;
  ctaLabel?: string;
}) {
  return (
    <section className="bg-night text-night-foreground" aria-label={eyebrow}>
      <div className="container pb-14 pt-12 sm:pb-20 sm:pt-16">
        <h1 className={`${h1Class} mt-0 text-night-foreground wai-rise`}>{title}</h1>
        {children && (
          <div
            className="wai-rise mt-6 max-w-[38rem] space-y-4 text-lg leading-relaxed text-night-muted [&_.text-foreground]:text-night-foreground [&_a]:text-night-foreground"
            style={{ "--i": 1 } as React.CSSProperties}
          >
            {children}
          </div>
        )}
        <Button asChild size="lg" variant="spark" className="wai-rise mt-8 w-full sm:w-auto" style={{ "--i": 2 } as React.CSSProperties}>
          <Link href={bookACallHref(need)}>
            {ctaLabel} <ArrowRight className="wai-nudge" aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </section>
  );
}

/** Closing call-to-action band. */
export function StudioCta({
  title = "Tell me what's slowing you down",
  text = "It's a free 20-minute call. I'll tell you honestly whether I can help, and what it would cost.",
  need,
  ctaLabel = "Book a call",
}: {
  title?: string;
  text?: string;
  need?: StudioNeed;
  ctaLabel?: string;
}) {
  return (
    <section className="bg-night text-night-foreground" aria-labelledby="studio-cta-heading">
      <div className="container py-16 text-center sm:py-24">
        <h2 id="studio-cta-heading" className={`${h2Class} text-night-foreground`}>
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-night-muted">{text}</p>
        <Button asChild size="lg" variant="spark" className="mt-8 w-full sm:w-auto">
          <Link href={bookACallHref(need)}>
            {ctaLabel} <ArrowRight className="wai-nudge" aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </section>
  );
}

/** Highlights a [placeholder] so it can't be missed in the preview. */
export function Placeholder({ children }: { children: React.ReactNode }) {
  return <mark className="rounded bg-[#FFF1B8] px-1 text-[#141414]">{children}</mark>;
}
