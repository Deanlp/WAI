import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="container grid gap-8 py-12 sm:grid-cols-3">
        <div>
          <p className="font-medium">{siteConfig.name}</p>
          <p className="mt-2 text-sm text-muted-foreground">{siteConfig.tagline}.</p>
        </div>
        <nav aria-label="Footer">
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              <Link className="transition-colors hover:text-foreground" href="/courses#free">
                Free courses
              </Link>
            </li>
            <li>
              <Link className="transition-colors hover:text-foreground" href="/courses#own-pace">
                Learn at your own pace
              </Link>
            </li>
            <li>
              <Link className="transition-colors hover:text-foreground" href="/workshop">
                Live online training
              </Link>
            </li>
            <li>
              <Link className="transition-colors hover:text-foreground" href="/setup-day">
                In-person training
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
          &copy; {new Date().getFullYear()} {siteConfig.name}. All prices in South African rand (ZAR). Payments processed securely
          by Payfast.
        </p>
      </div>
    </footer>
  );
}
