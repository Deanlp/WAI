"use client";

import { useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/sonner";
import { createKitOrder, createPayfastOrder } from "@/app/(checkout)/checkout/actions";

/**
 * 1. Server action creates a pending order + signed Payfast fields.
 * 2. We render them into a hidden form and POST it to Payfast's hosted checkout.
 */
export function PayfastButton({
  label,
  busyLabel = "Taking you to Payfast…",
  ...product
}: ({ courseSlug: string; kitSlug?: never } | { kitSlug: string; courseSlug?: never }) & {
  label: string;
  busyLabel?: string;
}) {
  const [pending, startTransition] = useTransition();
  const [payload, setPayload] = useState<{ processUrl: string; method: "post" | "get"; fields: [string, string][] } | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const router = useRouter();

  function onClick() {
    startTransition(async () => {
      const { kitSlug, courseSlug } = product;
      const result = kitSlug
        ? await createKitOrder({ kitSlug })
        : await createPayfastOrder({ courseSlug: courseSlug ?? "" });
      if (!result.ok) {
        toast.error(result.error);
        if (result.redirectTo) router.push(result.redirectTo);
        return;
      }
      setPayload({ processUrl: result.processUrl, method: result.method, fields: result.fields });
      // Submit after React has rendered the hidden inputs.
      requestAnimationFrame(() => formRef.current?.submit());
    });
  }

  const busy = pending || payload !== null;

  return (
    <>
      <Button size="lg" className="w-full" onClick={onClick} disabled={busy}>
        {busy ? <Loader2 className="animate-spin" aria-hidden="true" /> : <Lock aria-hidden="true" />}
        {busy ? busyLabel : label}
      </Button>
      {payload && (
        <form ref={formRef} action={payload.processUrl} method={payload.method} className="hidden" aria-hidden="true">
          {payload.fields.map(([name, value]) => (
            <input key={name} type="hidden" name={name} value={value} />
          ))}
        </form>
      )}
    </>
  );
}
