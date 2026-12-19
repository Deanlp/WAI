import type { Metadata } from "next";
import Link from "next/link";
import { CircleSlash } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cancelPendingOrder } from "../actions";

export const metadata: Metadata = { title: "Payment cancelled", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function CheckoutCancelPage(props: { searchParams: Promise<{ order?: string }> }) {
  const searchParams = await props.searchParams;
  if (searchParams.order) await cancelPendingOrder(searchParams.order);

  return (
    <div className="container flex justify-center py-12 sm:py-20">
      <Card className="w-full max-w-lg text-center">
        <CardContent className="flex flex-col items-center gap-4 pt-8">
          <CircleSlash className="h-12 w-12 text-muted-foreground" aria-hidden="true" />
          <h1 className="text-2xl font-medium">Payment cancelled</h1>
          <p className="text-muted-foreground">
            No problem – you haven&apos;t been charged. You can come back and buy whenever you&apos;re ready, or keep going
            with the free course in the meantime.
          </p>
          <div className="flex w-full flex-col gap-2 sm:flex-row sm:justify-center">
            <Button asChild>
              <Link href="/courses">Back to courses</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/courses/get-1-lead-this-week">Free course</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
