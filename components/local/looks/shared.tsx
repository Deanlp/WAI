import Link from "next/link";
import { AlertTriangle, Info } from "lucide-react";
import { LOCAL, localPath, type Business } from "@/lib/local";

/** The banner at the top of every business page in the test section. */
export function PreviewNotice({ business: b }: { business: Business }) {
  if (b.kind === "client") {
    return (
      <aside className="pl-banner pl-banner-warn" aria-label="About this preview">
        <div className="pl-wrap">
          <AlertTriangle aria-hidden="true" className="mt-0.5 h-5 w-5 flex-none" />
          <p>
            <strong>Preview only.</strong> {b.name} is a real business. Its written permission is needed before this page goes live.
            Buttons don&apos;t contact anyone.{" "}
            <Link className="underline" href={localPath()}>
              Back to the directory
            </Link>
          </p>
        </div>
      </aside>
    );
  }
  return (
    <aside className="pl-banner" aria-label="About this preview">
      <div className="pl-wrap">
        <Info aria-hidden="true" className="mt-0.5 h-5 w-5 flex-none" />
        <p>
          {b.kind === "sample" ? (
            <>
              <strong>Sample page.</strong> {b.name} is a made-up business, and its prices, reviews and number are examples.
            </>
          ) : (
            <>
              <strong>Preview.</strong> This is how {b.name}&apos;s page could look.
            </>
          )}{" "}
          Buttons don&apos;t contact anyone.{" "}
          <Link className="underline" href={localPath()}>
            Back to the directory
          </Link>
        </p>
      </div>
    </aside>
  );
}

/** A grey stand-in where the business's own photo goes. */
export function PhotoTile({
  caption,
  kind,
  square,
  className,
}: {
  caption: string;
  kind: Business["kind"];
  square?: boolean;
  className?: string;
}) {
  return (
    <figure className={[square ? "pl-photo pl-photo-square" : "pl-photo", className].filter(Boolean).join(" ")}>
      <figcaption>
        {caption}
        <span className="sr-only">{kind === "sample" ? " (sample placeholder, no photo)" : " (placeholder, no photo yet)"}</span>
      </figcaption>
    </figure>
  );
}

/** Legal details every page carries (ECTA s43), plus the directory link. */
export function SiteFooter({ business: b }: { business: Business }) {
  return (
    <footer className="pl-site-footer">
      <div className="pl-wrap pl-stack">
        <dl>
          <dt>Business</dt>
          <dd>{b.footer.legalName}</dd>
          <dt>Registration</dt>
          <dd>{b.footer.registration}</dd>
          <dt>Address</dt>
          <dd>{b.footer.address}</dd>
          <dt>Phone</dt>
          <dd className="pl-num">{b.phoneDisplay}</dd>
          {b.footer.email && (
            <>
              <dt>Email</dt>
              <dd>{b.footer.email}</dd>
            </>
          )}
          {b.footer.extra && (
            <>
              <dt>Also</dt>
              <dd>{b.footer.extra}</dd>
            </>
          )}
        </dl>
        {b.sourceNote && <p className="pl-caption">{b.sourceNote}</p>}
        <p className="flex flex-wrap gap-x-4 gap-y-1">
          <Link className="pl-link" href={localPath("privacy")}>
            Privacy notice
          </Link>
          <Link className="pl-link" href={localPath()}>
            Listed on {LOCAL.name}
          </Link>
        </p>
      </div>
    </footer>
  );
}

/** Stars as text for a rating, e.g. 4.5 → four full and one empty. */
export function starsText(value: number) {
  const full = Math.round(value);
  return "★".repeat(full) + "☆".repeat(5 - full);
}
