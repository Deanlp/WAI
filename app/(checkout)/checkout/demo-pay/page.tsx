import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { FlaskConical } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { createClient, getUser } from "@/lib/supabase/server";
import { isDemoPayments } from "@/lib/payments/mode";
import { formatZAR } from "@/lib/utils";
import { completeDemoPayment } from "../actions";

export const metadata: Metadata = { title: "Confirm your order", robots: { index: false } };
export const dynamic = "force-dynamic";

/**
 * DEMO PAYMENTS ONLY (PAYMENT_MODE=demo). Stands in for Payfast's hosted
 * checkout: shows the order and a "Complete order" button. 404 otherwise.
 */
export default async function DemoPayPage(props: { searchParams: Promise<{ order?: string }> }) {
  if (!isDemoPayments()) notFound();

  const { order: orderId = "" } = await props.searchParams;
  if (!/^MAI-\d{8}-\d{4}$/.test(orderId)) notFound();

  const user = await getUser();
  if (!user) redirect(`/login?redirect=${encodeURIComponent(`/checkout/demo-pay?order=${orderId}`)}`);

  const supabase = await createClient();
  const { data: order } = await supabase
    .from("orders")
    .select("order_id, status, amount_zar, courses(slug, title), kits(slug, title)")
    .eq("order_id", orderId)
    .eq("user_id", user.id)
    .maybeSingle();
  if (!order) notFound();
  if (order.status !== "pending") redirect(`/checkout/success?order=${order.order_id}`);

  const course = order.courses as { slug: string; title: string } | null;
  const kit = order.kits as { slug: string; title: string } | null;

  return (
    <div className="container flex justify-center py-8 sm:py-12">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle as="h1" className="text-2xl">Confirm your order</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <Alert variant="warning">
            <FlaskConical className="h-4 w-4" aria-hidden="true" />
            <AlertTitle>Early access – nothing is charged</AlertTitle>
            <AlertDescription>
              Payments aren&apos;t switched on yet, so you won&apos;t be asked for card details. Confirming unlocks the{" "}
              {kit ? "kit download" : "course"} straight away.
            </AlertDescription>
          </Alert>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">{kit ? "Kit" : "Course"}</dt>
              <dd className="text-right font-medium">{kit?.title ?? course?.title ?? "Course"}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Order</dt>
              <dd className="font-mono">{order.order_id}</dd>
            </div>
            <div className="flex items-center justify-between gap-4 border-t pt-3">
              <dt className="font-semibold">Price</dt>
              <dd className="text-2xl font-medium tabular">{formatZAR(order.amount_zar)}</dd>
            </div>
          </dl>
        </CardContent>
        <CardFooter className="flex flex-col items-stretch gap-2">
          <form action={completeDemoPayment}>
            <input type="hidden" name="order" value={order.order_id} />
            <Button type="submit" size="lg" className="w-full">
              Complete order
            </Button>
          </form>
          <Button asChild variant="ghost">
            <Link href={`/checkout/cancel?order=${order.order_id}`}>Cancel</Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
