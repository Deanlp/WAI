import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Download } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { KIT_DOCS_ONLY_NOTE } from "@/lib/kits";
import { getKit } from "@/lib/kits-queries";
import { formatZAR } from "@/lib/utils";

// Rendered per request: there is no incremental cache on Cloudflare (see
// open-next.config.ts), so a prerendered page would never pick up a new price
// or on_sale switch.
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const kit = await getKit(slug);
  if (!kit) return {};
  return { title: kit.title, description: `${kit.tagline} ${kit.forWho}` };
}

export default async function KitPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const kit = await getKit(slug);
  if (!kit) notFound();

  const buyable = kit.on_sale && kit.price_zar !== null;

  return (
    <div className="container max-w-3xl py-10 sm:py-14">
      <Breadcrumb items={[{ label: "Business kits", href: "/kits" }, { label: kit.title }]} />
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-medium tracking-[-0.01em] sm:text-4xl">{kit.title}</h1>
        {!kit.on_sale && <Badge variant="outline">Coming soon</Badge>}
      </div>
      <p className="mt-3 text-lg text-muted-foreground">{kit.tagline}</p>
      <p className="mt-2 text-muted-foreground">{kit.forWho}</p>

      <section aria-labelledby="inside-h" className="mt-10">
        <h2 id="inside-h" className="text-2xl font-medium tracking-[-0.01em]">
          What&apos;s inside
        </h2>
        <ul className="mt-5 space-y-3">
          {kit.inside.map((line) => (
            <li key={line} className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" aria-hidden="true" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted-foreground">
          <span className="font-medium text-foreground">Format:</span> {kit.format}, downloaded from your dashboard.{" "}
          {KIT_DOCS_ONLY_NOTE}
        </p>
        <p className="mt-4 text-sm text-muted-foreground">{kit.disclaimer}</p>
      </section>

      <section aria-labelledby="buy-h" className="mt-10 rounded-xl border p-6">
        <h2 id="buy-h" className="sr-only">
          Buy this kit
        </h2>
        {buyable ? (
          <>
            <p className="flex items-baseline justify-between gap-4">
              <span className="font-medium">Once-off price</span>
              <span className="text-2xl font-medium tabular">{formatZAR(kit.price_zar!)}</span>
            </p>
            <Button asChild size="lg" className="mt-5 w-full sm:w-auto">
              <Link href={`/checkout/kits/${kit.slug}`}>
                <Download aria-hidden="true" /> Buy and download
              </Link>
            </Button>
            <p className="mt-3 text-xs text-muted-foreground">
              You&apos;ll need a free account. The download is available as soon as payment is confirmed. See our{" "}
              <Link href="/terms#kits" className="underline">
                Terms
              </Link>{" "}
              for refunds on digital downloads.
            </p>
          </>
        ) : (
          <>
            <p className="font-medium">This kit isn&apos;t on sale yet.</p>
            <p className="mt-1 text-sm text-muted-foreground">
              We&apos;re finishing it now. In the meantime, the free course is a good place to start.
            </p>
            <Button asChild variant="outline" className="mt-4">
              <Link href="/courses/get-1-lead-this-week">
                Take the free course <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </>
        )}
      </section>

      <p className="mt-8 text-sm text-muted-foreground">
        Want it set up for you?{" "}
        <Link href={`/studio/book-a-call?need=${kit.setupNeed}`} className="underline">
          Book a call with Future Forward Studio
        </Link>
        .
      </p>
    </div>
  );
}
