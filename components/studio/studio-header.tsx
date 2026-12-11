import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/layout/logo";
import { MobileNav } from "@/components/layout/mobile-nav";
import { BOOK_A_CALL, STUDIO_NAV } from "@/lib/studio";

const navLink = "rounded-sm text-muted-foreground transition-colors hover:text-foreground";

export function StudioHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Logo side="studio" />

        {/* Five links plus a badge don't fit at tablet width, so the full nav starts at lg. */}
        <nav aria-label="Studio" className="hidden items-center gap-6 text-sm lg:flex">
          {STUDIO_NAV.map((l) => (
            <Link key={l.href} href={l.href} className={`${navLink} inline-flex items-center gap-2`}>
              {l.label}
              {l.badge && (
                <Badge variant="secondary" className="whitespace-nowrap">
                  {l.badge}
                </Badge>
              )}
            </Link>
          ))}
          <Button asChild size="sm">
            <Link href={BOOK_A_CALL}>Book a call</Link>
          </Button>
        </nav>

        <MobileNav side="studio" hideFrom="lg" links={STUDIO_NAV} cta={{ href: BOOK_A_CALL, label: "Book a call" }} />
      </div>
    </header>
  );
}
