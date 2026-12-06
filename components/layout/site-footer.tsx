import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t bg-muted/60">
      <div className="container grid gap-8 py-10 sm:grid-cols-3">
        <div>
          <p className="font-bold">{siteConfig.name}</p>
          <p className="mt-2 text-sm text-muted-foreground">{siteConfig.tagline}. Text-first, mobile-friendly and data-friendly.</p>
        </div>
        <nav aria-label="Footer">
          <ul className="space-y-2 text-sm">
            <li>
              <Link className="hover:underline" href="/workshop">
                Free workshop
              </Link>
            </li>
            <li>
              <Link className="hover:underline" href="/setup-day">
                Setup Day
              </Link>
            </li>
            <li>
              <Link className="hover:underline" href="/courses">
                Courses
              </Link>
            </li>
            <li>
              <Link className="hover:underline" href="/privacy-policy">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link className="hover:underline" href="/terms">
                Terms of Service
              </Link>
            </li>
          </ul>
        </nav>
        <div className="text-sm text-muted-foreground">
          <p>{siteConfig.legalEntity}</p>
          <p>Reg. no. {siteConfig.registrationNumber}</p>
          <p>{siteConfig.physicalAddress}</p>
          <p>
            <a className="hover:underline" href={`mailto:${siteConfig.contactEmail}`}>
              {siteConfig.contactEmail}
            </a>
          </p>
        </div>
      </div>
      <div className="border-t">
        <p className="container py-4 text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} {siteConfig.name}. All prices in South African rand (ZAR). Payments processed securely
          by Payfast.
        </p>
      </div>
    </footer>
  );
}
