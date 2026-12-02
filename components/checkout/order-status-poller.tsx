"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

/**
 * Payfast's ITN (server-to-server notify) usually lands within seconds of the
 * customer returning, but can be slower. Re-render the server page every few
 * seconds for up to ~3 minutes until the order is marked paid.
 */
export function OrderStatusPoller({ intervalMs = 4000, maxTries = 45 }: { intervalMs?: number; maxTries?: number }) {
  const router = useRouter();
  const [tries, setTries] = useState(0);

  useEffect(() => {
    if (tries >= maxTries) return;
    const t = setTimeout(() => {
      router.refresh();
      setTries((n) => n + 1);
    }, intervalMs);
    return () => clearTimeout(t);
  }, [tries, maxTries, intervalMs, router]);

  if (tries >= maxTries) {
    return (
      <p className="text-sm text-muted-foreground">
        This is taking longer than usual. Your payment is safe – refresh this page in a few minutes or check your dashboard.
      </p>
    );
  }
  return null;
}
