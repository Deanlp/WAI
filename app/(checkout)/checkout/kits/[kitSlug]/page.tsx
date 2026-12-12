import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { CheckCircle2, FlaskConical, ShieldCheck } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { PayfastButton } from "@/components/checkout/payfast-button";
import { getKit, getMyKits } from "@/lib/kits-queries";
import { getUser } from "@/lib/supabase/server";
import { siteConfig } from "@/lib/site-config";
import { getPayfastConfig } from "@/lib/payfast/config";
import { isDemoPayments } from "@/lib/payments/mode";
import { formatZAR } from "@/lib/utils";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function KitCheckoutPage({ params }: { params: Promise<{ kitSlug: string }> }) {
  const { kitSlug } = await params;
  const kit = await getKit(kitSlug);
  if (!kit) notFound();

  const user = await getUser();
  if (!user) redirect(`/login?redirect=${encodeURIComponent(`/checkout/kits/${kit.slug}`)}`);
  if (!kit.on_sale || kit.price_zar === null) redirect(`/kits/${kit.slug}`);
  if ((await getMyKits()).some((k) => k.slug === kit.slug)) redirect("/dashboard#my-kits");

  const demo = isDemoPayments();
  let isSandbox = true;
  try {
    isSandbox = getPayfastConfig().isSandbox;
  } catch {
    // Payfast not configured – the button will show an error; treat as test mode.
  }
  const price = formatZAR(kit.price_zar);

  return (
    <div className="container max-w-2xl py-8 sm:py-12">
      <Breadcrumb items={[{ label: "Business kits", href: "/kits" }, { label: kit.title, href: `/kits/${kit.slug}` }, { label: "Checkout" }]} />
      <h1 className="mt-4 text-3xl font-medium tracking-[-0.01em]">Checkout</h1>

      {demo ? (
        <Alert variant="warning" className="mt-4">
          <FlaskConical className="h-4 w-4" aria-hidden="true" />
          <AlertTitle>Early access – no payment is taken</AlertTitle>
          <AlertDescription>
            We&apos;re testing the site. Go through checkout as normal: you won&apos;t be asked for card details, nothing
            is charged, and the download unlocks straight away.
          </AlertDescription>
        </Alert>
      ) : isSandbox && (
        <Alert variant="warning" className="mt-4">
          <FlaskConical className="h-4 w-4" aria-hidden="true" />
          <AlertTitle>Test mode – no real money is charged</AlertTitle>
          <AlertDescription>
            Payments are running in the Payfast sandbox while we test the site. Use the sandbox&apos;s test payment
            options – please don&apos;t enter real card details.
          </AlertDescription>
        </Alert>
      )}

      <Card className="mt-6">
        <CardHeader>
          <CardTitle as="h2" className="text-xl">{kit.title}</CardTitle>
          <CardDescription className="text-base">{kit.tagline}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div>
            <h2 className="text-sm font-semibold">What you get</h2>
            <ul className="mt-2 space-y-1.5 text-sm">
              {kit.inside.map((line) => (
                <li key={line} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                  {line}
                </li>
              ))}
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                {kit.format}, downloaded from your dashboard
              </li>
            </ul>
          </div>
          <dl className="flex items-center justify-between border-t pt-4">
            <dt className="font-semibold">Total (once-off)</dt>
            <dd className="text-2xl font-medium tabular">{price}</dd>
          </dl>
          {siteConfig.vatNumber && <p className="text-xs text-muted-foreground">Price includes VAT. VAT no. {siteConfig.vatNumber}.</p>}
        </CardContent>
        <CardFooter className="flex flex-col items-stretch gap-3">
          {demo ? (
            <PayfastButton kitSlug={kit.slug} label={`Buy for ${price}`} busyLabel="Starting checkout…" />
          ) : (
            <>
              <PayfastButton kitSlug={kit.slug} label={`Pay ${price} securely with Payfast`} />
              <p className="flex items-start gap-2 text-xs text-muted-foreground">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                You&apos;ll be taken to Payfast to pay by card, Instant EFT or other methods. We never see or store your
                card details. The download unlocks as soon as Payfast confirms your payment.
              </p>
            </>
          )}
          <p className="text-xs text-muted-foreground">
            By paying you agree to our{" "}
            <Link href="/terms#kits" className="underline">
              Terms
            </Link>
            . The download is available straight away, so change-of-mind refunds aren&apos;t available.
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
