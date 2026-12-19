import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { bookACallHref, type StudioNeed } from "@/lib/studio";

export const h1Class =
  "mt-4 max-w-3xl text-[36px] font-medium leading-[1.08] tracking-[-0.02em] sm:text-5xl sm:tracking-[-0.03em] lg:text-[56px]";
export const h2Class = "text-[26px] font-medium leading-tight tracking-[-0.01em] sm:text-[32px]";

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
    <section className="container pb-12 pt-12 sm:pb-16 sm:pt-16">
      <p className="text-sm text-muted-foreground">{eyebrow}</p>
      <h1 className={h1Class}>{title}</h1>
      {children && <div className="mt-6 max-w-[38rem] space-y-4 text-lg leading-relaxed text-muted-foreground">{children}</div>}
      <Button asChild size="lg" className="mt-8 w-full sm:w-auto">
        <Link href={bookACallHref(need)}>
          {ctaLabel} <ArrowRight aria-hidden="true" />
        </Link>
      </Button>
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
    <section className="border-t bg-secondary/50" aria-labelledby="studio-cta-heading">
      <div className="container py-16 text-center sm:py-20">
        <h2 id="studio-cta-heading" className={h2Class}>
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">{text}</p>
        <Button asChild size="lg" className="mt-8 w-full sm:w-auto">
          <Link href={bookACallHref(need)}>
            {ctaLabel} <ArrowRight aria-hidden="true" />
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
