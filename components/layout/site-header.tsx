import Link from "next/link";
import { getUser } from "@/lib/supabase/server";
import { signOut } from "@/app/(auth)/actions";
import { Button } from "@/components/ui/button";
import { Logo } from "./logo";
import { MobileNav } from "./mobile-nav";

export const NAV_LINKS = [
  { href: "/courses/get-1-lead-this-week", label: "Free course" },
  { href: "/workshop", label: "Free workshop" },
  { href: "/setup-day", label: "Setup Day" },
];

const navLink = "rounded-sm text-muted-foreground transition-colors hover:text-foreground";

export async function SiteHeader() {
  let user = null;
  try {
    user = await getUser();
  } catch {
    // Supabase not configured yet – render logged-out header.
  }

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <div className="container flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-6 text-sm md:flex">
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={navLink}>
              {l.label}
            </Link>
          ))}
          {user ? (
            <>
              <Link href="/dashboard" className={navLink}>
                Dashboard
              </Link>
              <Link href="/account" className={navLink}>
                Account
              </Link>
              <form action={signOut}>
                <Button type="submit" variant="outline" size="sm">
                  Log out
                </Button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login" className={navLink}>
                Log in
              </Link>
              <Button asChild size="sm">
                <Link href="/signup">Sign up free</Link>
              </Button>
            </>
          )}
        </nav>

        <MobileNav isLoggedIn={Boolean(user)} links={NAV_LINKS} signOutAction={signOut} />
      </div>
    </header>
  );
}
