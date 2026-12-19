import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Wordmark } from "@/components/layout/wordmark";
import { Mark } from "@/components/studio/sections";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: { absolute: brand.parent.name },
  description: "We build AI and automation into your business, or teach you to do it yourself.",
  robots: { index: false, follow: false },
};

/**
 * Parent page. Studio (the agency) leads; Skills is the do-it-yourself option.
 */
export default function HubPage() {
  return (
    <div className="flex w-full flex-col">
      <section data-side="studio" className="flex-1 bg-night text-night-foreground">
        <div className="container flex flex-col justify-center py-14 sm:py-20">
          <Wordmark tone="night" animate className="text-[34px] sm:text-[40px]" />
          <h1 className="wai-rise mt-10 max-w-4xl font-display text-[40px] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-[60px] lg:text-[72px]">
            We build the systems that answer your enquiries, so you can <Mark>get on</Mark> with the work.
          </h1>
          <p className="wai-rise mt-6 max-w-[38rem] text-lg leading-relaxed text-night-muted" style={{ "--i": 1 } as React.CSSProperties}>
            Websites, enquiry systems and automations for small South African businesses, set up on your phone and handed
            over to you.
          </p>
          <div className="wai-rise mt-8" style={{ "--i": 2 } as React.CSSProperties}>
            <Button asChild size="lg" variant="spark" className="w-full sm:w-auto">
              <Link href={brand.studio.basePath}>
                Have it built for you <ArrowRight className="wai-nudge" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <section data-side="skills" className="border-t bg-background">
        <div className="container flex flex-col gap-4 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-[-0.01em]">Rather learn to do it yourself?</h2>
            <p className="mt-1 text-muted-foreground">
              {brand.skills.name}: a free course, a free live workshop and in-person Setup Days.
            </p>
          </div>
          <Button asChild size="lg" variant="outline" className="w-full shrink-0 sm:w-auto">
            <Link href={brand.skills.basePath}>
              Learn it yourself <ArrowRight className="wai-nudge" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
