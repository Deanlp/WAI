import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { CheckCircle2, FlaskConical, ShieldCheck } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { PayfastButton } from "@/components/checkout/payfast-button";
import { getCourseBySlug, getLessonOutline, hasCourseAccess } from "@/lib/courses/queries";
import { getUser } from "@/lib/supabase/server";
import { siteConfig } from "@/lib/site-config";
import { getPayfastConfig } from "@/lib/payfast/config";
import { isDemoPayments } from "@/lib/payments/mode";
import { formatZAR } from "@/lib/utils";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default async function CheckoutPage({ params }: { params: Promise<{ courseSlug: string }> }) {
  const { courseSlug } = await params;
  const course = await getCourseBySlug(courseSlug);
  if (!course) notFound();

  const user = await getUser();
  if (!user) redirect(`/login?redirect=${encodeURIComponent(`/checkout/${course.slug}`)}`);
  if (course.is_free) redirect(`/courses/${course.slug}`);
  if (await hasCourseAccess(course)) redirect(`/courses/${course.slug}`);

  const outline = await getLessonOutline(course.id);
  const demo = isDemoPayments();
  let isSandbox = true;
  try {
    isSandbox = getPayfastConfig().isSandbox;
  } catch {
    // Payfast not configured – the button will show an error; treat as test mode.
  }
  const price = formatZAR(course.price_zar);

  return (
    <div className="container max-w-2xl py-8 sm:py-12">
      <Breadcrumb items={[{ label: "Courses", href: "/courses" }, { label: course.title, href: `/courses/${course.slug}` }, { label: "Checkout" }]} />
      <h1 className="mt-4 text-3xl font-medium tracking-[-0.01em]">Checkout</h1>

      {demo ? (
        <Alert variant="warning" className="mt-4">
          <FlaskConical className="h-4 w-4" aria-hidden="true" />
          <AlertTitle>Early access – no payment is taken</AlertTitle>
          <AlertDescription>
            We&apos;re testing the site. Go through checkout as normal: you won&apos;t be asked for card details and
            nothing is charged, and the course unlocks straight away.
          </AlertDescription>
        </Alert>
      ) : isSandbox && (
        <Alert variant="warning" className="mt-4">
          <FlaskConical className="h-4 w-4" aria-hidden="true" />
          <AlertTitle>Test mode – no real money is charged</AlertTitle>
          <AlertDescription>
            Payments are running in the Payfast sandbox while we test the site. Use the sandbox&apos;s test payment
            options – please don&apos;t enter real card details. Completing a test payment unlocks the course so you can
            try it out.
          </AlertDescription>
        </Alert>
      )}

      <Card className="mt-6">
        <CardHeader>
          <CardTitle as="h2" className="text-xl">{course.title}</CardTitle>
          <CardDescription className="text-base">{course.description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div>
            <h2 className="text-sm font-semibold">What you get</h2>
            <ul className="mt-2 space-y-1.5 text-sm">
              {outline.map((l) => (
                <li key={l.id} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                  {l.title}
                </li>
              ))}
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                Lifetime access · progress tracking · downloadable blueprints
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
            <PayfastButton courseSlug={course.slug} label={`Buy for ${price}`} busyLabel="Starting checkout…" />
          ) : (
            <>
              <PayfastButton courseSlug={course.slug} label={`Pay ${price} securely with Payfast`} />
              <p className="flex items-start gap-2 text-xs text-muted-foreground">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                You&apos;ll be taken to Payfast to pay by card, Instant EFT or other methods. We never see or store your
                card details. Access is granted as soon as Payfast confirms your payment.
              </p>
            </>
          )}
          <p className="text-xs text-muted-foreground">
            By paying you agree to our{" "}
            <Link href="/terms" className="underline">
              Terms
            </Link>
            . You&apos;ll get access straight away, so change-of-mind refunds aren&apos;t available.
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
