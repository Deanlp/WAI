import Link from "next/link";
import { brand } from "@/lib/brand";
import { siteConfig } from "@/lib/site-config";
import { BOOK_A_CALL, STUDIO_NAV } from "@/lib/studio";

const link = "transition-colors hover:text-foreground";

export function StudioFooter() {
  return (
    <footer className="border-t">
      <div className="container grid gap-8 py-12 sm:grid-cols-3">
        <div>
          <p className="font-medium">{brand.studio.name}</p>
          <p className="mt-2 text-sm text-muted-foreground">{brand.studio.tagline}.</p>
          <p className="mt-4 text-sm text-muted-foreground">
            Rather learn to do it yourself?{" "}
            <Link className="font-medium text-foreground underline underline-offset-2 hover:text-primary" href={brand.skills.basePath}>
              {brand.skills.name}
            </Link>
          </p>
        </div>
        <nav aria-label="Studio footer">
          <ul className="space-y-2 text-sm text-muted-foreground">
            {STUDIO_NAV.map((l) => (
              <li key={l.href}>
                <Link className={link} href={l.href}>
                  {l.label}
                  {l.badge && <span className="text-subtle"> ({l.badge.toLowerCase()})</span>}
                </Link>
              </li>
            ))}
            <li>
              <Link className={link} href={BOOK_A_CALL}>
                Book a call
              </Link>
            </li>
            <li>
              <Link className={link} href="/privacy-policy">
                Privacy policy
              </Link>
            </li>
            <li>
              <Link className={link} href="/terms">
                Terms of service
              </Link>
            </li>
          </ul>
        </nav>
        <div className="space-y-1 text-sm text-muted-foreground">
          <p>{siteConfig.legalEntity}</p>
          <p>Reg. no. {siteConfig.registrationNumber}</p>
          {siteConfig.vatNumber && <p>VAT no. {siteConfig.vatNumber}</p>}
          <p>{siteConfig.physicalAddress}</p>
          <p>
            <a className={link} href={`mailto:${siteConfig.contactEmail}`}>
              {siteConfig.contactEmail}
            </a>
          </p>
        </div>
      </div>
      <div className="border-t">
        <p className="container py-4 text-xs text-subtle">
          &copy; {new Date().getFullYear()} {brand.studio.name}. All prices in South African rand (ZAR). Payments processed
          securely by Payfast.
        </p>
      </div>
    </footer>
  );
}
