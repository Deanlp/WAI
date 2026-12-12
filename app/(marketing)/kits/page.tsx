import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { KIT_DOCS_ONLY_NOTE } from "@/lib/kits";
import { getKits } from "@/lib/kits-queries";
import { formatZAR } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Business kits",
  description:
    "Ready-made step-by-step procedures (SOPs), checklists and message templates for South African small businesses. Once-off prices in rand, download straight away.",
};

export const dynamic = "force-dynamic";

export default async function KitsPage() {
  const kits = await getKits();

  return (
    <div className="container py-10 sm:py-14">
      <header className="max-w-2xl">
        <h1 className="text-3xl font-medium tracking-[-0.01em] sm:text-4xl">Business kits: run your business the same way every day</h1>
        <p className="mt-3 text-lg text-muted-foreground">
          Each kit is a set of step-by-step procedures (SOPs) written for a South African small business, with checklists,
          WhatsApp message templates and AI prompts. Pay once, download it, and make it your own.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{KIT_DOCS_ONLY_NOTE}</p>
      </header>

      <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {kits.map((kit) => (
          <li key={kit.slug}>
            <Link
              href={`/kits/${kit.slug}`}
              className="group flex h-full flex-col rounded-xl border p-6 transition-colors hover:border-foreground/30"
            >
              <div className="flex items-center justify-between gap-3">
                <FileText className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
                {!kit.on_sale && <Badge variant="outline">Coming soon</Badge>}
              </div>
              <h2 className="mt-4 text-lg font-medium">{kit.title}</h2>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{kit.tagline}</p>
              <p className="mt-5 flex items-center justify-between text-sm">
                <span className="font-medium tabular">{kit.on_sale && kit.price_zar ? formatZAR(kit.price_zar) : " "}</span>
                <span className="inline-flex items-center gap-1 text-muted-foreground group-hover:text-foreground">
                  See what&apos;s inside <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </p>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-12 max-w-2xl rounded-xl border bg-secondary/50 p-6">
        <p className="font-medium">Want it set up for you?</p>
        <p className="mt-1 text-muted-foreground">
          Future Forward Studio can turn a kit into working systems for your business: forms, reminders and automated
          messages. Tell us what you need and we&apos;ll quote.
        </p>
        <Link href="/studio/book-a-call?need=automation" className="mt-4 inline-flex items-center gap-1 font-medium underline-offset-4 hover:underline">
          Book a call with the Studio <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
