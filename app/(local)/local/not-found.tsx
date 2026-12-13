import Link from "next/link";
import { DirectoryHeader } from "@/components/local/chrome";
import { localPath } from "@/lib/local";

export default function LocalNotFound() {
  return (
    <>
      <DirectoryHeader />
      <main id="main" className="flex-1">
        <div className="pl-wrap pl-section pl-stack" style={{ maxWidth: 560 }}>
          <h1>Page not found</h1>
          <p className="pl-muted">We couldn&apos;t find that page. It may have moved.</p>
          <p>
            <Link className="pl-btn pl-btn-brand" href={localPath()}>
              Back to the directory
            </Link>
          </p>
        </div>
      </main>
    </>
  );
}
