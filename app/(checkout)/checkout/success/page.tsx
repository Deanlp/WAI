import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, CheckCircle2, Loader2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { OrderStatusPoller } from "@/components/checkout/order-status-poller";
import { lessonHref } from "@/lib/courses/queries";
import { createClient, getUser } from "@/lib/supabase/server";
import { siteConfig } from "@/lib/site-config";
import { isDemoPayments } from "@/lib/payments/mode";
import { formatZAR } from "@/lib/utils";

export const metadata: Metadata = { title: "Payment received", robots: { index: false } };
export const dynamic = "force-dynamic";

/**
 * Payfast return_url. The browser redirect itself is NOT proof of payment
 * (anyone can visit this URL). Access is only granted by the verified ITN
 * at /api/payfast/notify, so this page reads the order + enrolment from the
 * database and waits for the ITN if it hasn't arrived yet.
 */
export default async function CheckoutSuccessPage(props: { searchParams: Promise<{ order?: string }> }) {
  const searchParams = await props.searchParams;
  const user = await getUser();
  if (!user) redirect("/login?redirect=/dashboard");

  const orderId = searchParams.order ?? "";
  const supabase = await createClient();
  const { data: order } = /^MAI-\d{8}-\d{4}$/.test(orderId)
    ? await supabase
        .from("orders")
        .select("order_id, status, amount_zar, course_id, kit_id, courses(slug, title), kits(slug, title)")
        .eq("order_id", orderId)
        .eq("user_id", user.id)
        .maybeSingle()
    : { data: null };

  if (!order) {
    return (
      <Shell>
        <XCircle className="h-12 w-12 text-destructive" aria-hidden="true" />
        <CardTitle as="h1" className="text-2xl">We couldn&apos;t find that order</CardTitle>
        <p className="text-muted-foreground">
          If you were charged, don&apos;t worry – email{" "}
          <a className="underline" href={`mailto:${siteConfig.contactEmail}`}>
            {siteConfig.contactEmail}
          </a>{" "}
          with your Payfast receipt and we&apos;ll sort it out.
        </p>
        <Button asChild>
          <Link href="/dashboard">Go to dashboard</Link>
        </Button>
      </Shell>
    );
  }

  const course = order.courses as { slug: string; title: string } | null;
  const kit = order.kits as { slug: string; title: string } | null;

  if (order.status === "paid" && kit) {
    return (
      <Shell>
        <CheckCircle2 className="h-12 w-12 text-success" aria-hidden="true" />
        <CardTitle as="h1" className="text-2xl">{isDemoPayments() ? "Your kit is ready" : "Payment successful – your kit is ready"}</CardTitle>
        <p className="text-muted-foreground">
          Thank you. <strong className="text-foreground">{kit.title}</strong> is in your dashboard under My kits. Order{" "}
          {order.order_id} ·{" "}
          {isDemoPayments() ? "No payment was taken." : `${formatZAR(order.amount_zar)}. Payfast will email you a receipt.`}
        </p>
        <div className="flex w-full flex-col gap-2 sm:flex-row sm:justify-center">
          <Button asChild size="lg">
            <a href={`/api/kits/${kit.slug}/download`}>
              Download the kit <ArrowRight aria-hidden="true" />
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/dashboard#my-kits">Go to My kits</Link>
          </Button>
        </div>
      </Shell>
    );
  }

  if (order.status === "paid" && course && order.course_id) {
    const { data: first } = await supabase
      .from("lesson_outlines")
      .select("slug")
      .eq("course_id", order.course_id)
      .order("order")
      .limit(1)
      .maybeSingle();
    return (
      <Shell>
        <CheckCircle2 className="h-12 w-12 text-success" aria-hidden="true" />
        <CardTitle as="h1" className="text-2xl">{isDemoPayments() ? "You\u2019re in!" : "Payment successful – you\u2019re in!"}</CardTitle>
        <p className="text-muted-foreground">
          Thank you. <strong className="text-foreground">{course.title}</strong> is unlocked. Order {order.order_id} ·{" "}
          {isDemoPayments() ? "No payment was taken." : `${formatZAR(order.amount_zar)}. Payfast will email you a receipt.`}
        </p>
        <div className="flex w-full flex-col gap-2 sm:flex-row sm:justify-center">
          <Button asChild size="lg">
            <Link href={first ? lessonHref(course.slug, first.slug) : `/courses/${course.slug}`}>
              Start the first module <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/dashboard">Go to dashboard</Link>
          </Button>
        </div>
      </Shell>
    );
  }

  if (order.status === "failed" || order.status === "cancelled") {
    return (
      <Shell>
        <XCircle className="h-12 w-12 text-destructive" aria-hidden="true" />
        <CardTitle as="h1" className="text-2xl">Payment not completed</CardTitle>
        <p className="text-muted-foreground">Payfast didn&apos;t confirm this payment, so you haven&apos;t been charged for order {order.order_id}.</p>
        {course && (
          <Button asChild>
            <Link href={`/checkout/${course.slug}`}>Try again</Link>
          </Button>
        )}
        {kit && (
          <Button asChild>
            <Link href={`/checkout/kits/${kit.slug}`}>Try again</Link>
          </Button>
        )}
      </Shell>
    );
  }

  // Pending – waiting for the ITN.
  return (
    <Shell>
      <Loader2 className="h-12 w-12 animate-spin text-primary" aria-hidden="true" />
      <CardTitle as="h1" className="text-2xl">Confirming your payment…</CardTitle>
      <p className="text-muted-foreground" aria-live="polite">
        We&apos;re waiting for Payfast to confirm order {order.order_id}. This usually takes a few seconds – this page will
        update by itself.
      </p>
      <OrderStatusPoller />
    </Shell>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="container flex justify-center py-12 sm:py-20">
      <Card className="w-full max-w-lg text-center">
        <CardContent className="flex flex-col items-center gap-4 pt-8">{children}</CardContent>
      </Card>
    </div>
  );
}
