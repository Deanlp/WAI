import Link from "next/link";
import { brand } from "@/lib/brand";
import { siteConfig } from "@/lib/site-config";

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="container grid gap-8 py-12 sm:grid-cols-3">
        <div>
          <p className="font-medium">{brand.skills.name}</p>
          <p className="mt-2 text-sm text-muted-foreground">{brand.skills.tagline}.</p>
          <p className="mt-4 text-sm text-muted-foreground">
            Need it built for you?{" "}
            <Link className="font-medium text-foreground underline underline-offset-2 hover:text-primary" href={brand.studio.basePath}>
              {brand.studio.name}
            </Link>
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              <Link className="transition-colors hover:text-foreground" href="/workshop">
                Free workshop
              </Link>
            </li>
            <li>
              <Link className="transition-colors hover:text-foreground" href="/setup-day">
                Setup Day
              </Link>
            </li>
            <li>
              <Link className="transition-colors hover:text-foreground" href="/courses">
                Courses
              </Link>
            </li>
            <li>
              <Link className="transition-colors hover:text-foreground" href="/kits">
                Business kits
              </Link>
            </li>
            <li>
              <Link className="transition-colors hover:text-foreground" href="/privacy-policy">
                Privacy policy
              </Link>
            </li>
            <li>
              <Link className="transition-colors hover:text-foreground" href="/terms">
                Terms of service
              </Link>
            </li>
          </ul>
        </nav>
        <div className="space-y-1 text-sm text-muted-foreground">
          <p>{siteConfig.legalEntity}</p>
          <p>Reg. no. {siteConfig.registrationNumber}</p>
          <p>{siteConfig.physicalAddress}</p>
          <p>
            <a className="transition-colors hover:text-foreground" href={`mailto:${siteConfig.contactEmail}`}>
              {siteConfig.contactEmail}
            </a>
          </p>
        </div>
      </div>
      <div className="border-t">
        <p className="container py-4 text-xs text-subtle">
          &copy; {new Date().getFullYear()} {brand.skills.name}. All prices in South African rand (ZAR). Payments processed securely
          by Payfast.
        </p>
      </div>
    </footer>
  );
}
