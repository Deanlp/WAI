"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import type { Side } from "@/lib/brand";

type Props = {
  links: { href: string; label: string; badge?: string }[];
  /** Width from which the desktop nav takes over and this menu button hides. */
  hideFrom?: "md" | "lg";
  /** The menu is portalled outside the page wrapper, so it needs the side for its accent colour. */
  side?: Side;
} & (
  | { isLoggedIn: boolean; signOutAction: () => Promise<void>; cta?: never }
  /** Studio: one call-to-action button instead of the log-in / sign-up buttons. */
  | { cta: { href: string; label: string }; isLoggedIn?: never; signOutAction?: never }
);

export function MobileNav({ isLoggedIn = false, links, signOutAction, cta, side = "skills", hideFrom = "md" }: Props) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const allLinks: { href: string; label: string; badge?: string }[] = [
    ...links,
    ...(isLoggedIn
      ? [
          { href: "/dashboard", label: "Dashboard" },
          { href: "/account", label: "Account" },
        ]
      : []),
  ];

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className={hideFrom === "lg" ? "lg:hidden" : "md:hidden"} aria-label="Open menu">
          <Menu className="h-5 w-5" aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="flex flex-col" data-side={side}>
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
          <SheetDescription className="sr-only">Site navigation</SheetDescription>
        </SheetHeader>
        <nav aria-label="Mobile" className="mt-2 flex flex-col gap-1">
          {allLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={close}
              className="flex items-center gap-2 rounded-md px-3 py-3 text-base font-medium hover:bg-accent focus-visible:bg-accent"
            >
              {l.label}
              {l.badge && <Badge variant="secondary">{l.badge}</Badge>}
            </Link>
          ))}
        </nav>
        <div className="mt-auto flex flex-col gap-2 border-t pt-4">
          {cta ? (
            <Button asChild size="lg" onClick={close}>
              <Link href={cta.href}>{cta.label}</Link>
            </Button>
          ) : isLoggedIn && signOutAction ? (
            <form action={signOutAction} onSubmit={close}>
              <Button type="submit" variant="outline" className="w-full">
                Log out
              </Button>
            </form>
          ) : (
            <>
              <Button asChild size="lg" onClick={close}>
                <Link href="/signup">Sign up free</Link>
              </Button>
              <Button asChild size="lg" variant="outline" onClick={close}>
                <Link href="/login">Log in</Link>
              </Button>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
