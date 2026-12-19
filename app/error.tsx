"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { SideSwitcher } from "@/components/layout/side-switcher";
import { brand, sideFromPath } from "@/lib/brand";

// Root error boundary: replaces the side layouts, so it shows the switcher bar itself.
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const side = sideFromPath(usePathname());

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div data-side={side} className="flex min-h-screen flex-col">
      <SideSwitcher active={side} />
      <main id="main" className="container flex max-w-lg flex-1 flex-col items-center gap-4 py-20 text-center">
        <h1 className="text-2xl font-medium">Something went wrong</h1>
        <p className="text-muted-foreground">
          This might be a connection hiccup. Your progress is saved – please try again.
        </p>
        <div className="flex gap-2">
          <Button onClick={reset}>Try again</Button>
          <Button asChild variant="outline">
            <Link href={brand[side].basePath}>Home</Link>
          </Button>
        </div>
      </main>
    </div>
  );
}
