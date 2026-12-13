import type { Metadata } from "next";
import { SideSwitcher } from "@/components/layout/side-switcher";
import { LOCAL } from "@/lib/local";
import "./local.css";

/**
 * Pinelands Local test section: the suburb directory and client micro sites.
 * Reached from the "Local" tab in the switcher bar, for testing and review.
 * Self-contained like Studio, and built to move to its own domain at go-live
 * (see the header comment in lib/local.ts).
 */
export const metadata: Metadata = {
  // absolute: the Skills title template from the root layout must not apply here.
  title: { absolute: `${LOCAL.name} (test preview)`, template: `%s | ${LOCAL.name}` },
  description: `Local businesses in ${LOCAL.areaLine}. Test preview, not live.`,
  // Test section: never indexed.
  robots: { index: false, follow: false },
};

export default function LocalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div data-side="local" className="flex min-h-screen flex-col">
      <SideSwitcher active="local" />
      {/* .pl scopes the section's own styles (local.css); the switcher bar keeps the site's. */}
      <div className="pl flex flex-1 flex-col">{children}</div>
    </div>
  );
}
