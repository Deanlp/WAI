"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

type Props = {
  isLoggedIn: boolean;
  links: { href: string; label: string }[];
  signOutAction: () => Promise<void>;
};

export function MobileNav({ isLoggedIn, links, signOutAction }: Props) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const allLinks = [
    ...links,
    ...(isLoggedIn
      ? [
          { href: "/dashboard", label: "My learning" },
          { href: "/account", label: "Account" },
        ]
      : []),
  ];

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="lg:hidden" aria-label="Open menu">
          <Menu className="h-5 w-5" aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="flex flex-col">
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
              className="rounded-md px-3 py-3 text-base font-medium hover:bg-accent focus-visible:bg-accent"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto flex flex-col gap-2 border-t pt-4">
          {isLoggedIn ? (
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
