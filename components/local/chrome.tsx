import Link from "next/link";
import { FlaskConical } from "lucide-react";
import { LOCAL, localPath } from "@/lib/local";

/** Says plainly that this whole section is a test, on every directory page. */
export function TestBanner() {
  return (
    <aside className="pl-banner" aria-label="About this preview">
      <div className="pl-wrap">
        <FlaskConical aria-hidden="true" className="mt-0.5 h-5 w-5 flex-none" />
        <p>
          <strong>Test preview.</strong> {LOCAL.name} is a working name, the prices are draft estimates, and businesses marked
          &ldquo;Sample&rdquo; are made up. Nothing here is live or contacts anyone.
        </p>
      </div>
    </aside>
  );
}

export function DirectoryHeader() {
  return (
    <header className="pl-dir-header">
      <div className="pl-wrap">
        <Link href={localPath()} className="pl-logo">
          <span className="pl-logo-dot" aria-hidden="true" />
          {LOCAL.name}
        </Link>
        <nav aria-label={`${LOCAL.name} menu`} className="pl-dir-nav">
          <Link href={`${localPath()}#categories`}>Find a business</Link>
          <Link href={localPath("join")}>List your business</Link>
        </nav>
      </div>
    </header>
  );
}

export function DirectoryFooter() {
  return (
    <footer className="pl-dir-footer">
      <div className="pl-wrap pl-stack">
        <p>
          <strong className="text-white">{LOCAL.name}</strong> lists local businesses in {LOCAL.areaLine}.
        </p>
        <p>
          Run by [company name to be confirmed], registration number [to be added], [address to be added]. These legal details
          must be complete before launch (ECTA section 43).
        </p>
        <p className="flex flex-wrap gap-x-4 gap-y-1">
          <Link href={localPath("privacy")}>Privacy notice (draft)</Link>
          <Link href={localPath("join")}>List your business</Link>
        </p>
      </div>
    </footer>
  );
}
