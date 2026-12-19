import Link from "next/link";
import { brand, TABS, type Tab } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { Wordmark } from "./wordmark";

/**
 * Thin bar above the site header on every page.
 * Left: the parent wordmark (to the /hub preview page).
 * Right: the Skills / Studio toggle plus any test-section tabs (TABS in
 * lib/brand.ts), built as plain links so it works without JS.
 * `active` comes from the URL (see sideFromPath in lib/brand.ts); null on /hub.
 *
 * At go-live (FF-L1) each side moves to its own host and this becomes plain
 * cross-links: only the two hrefs change.
 */
export function SideSwitcher({ active }: { active: Tab | null }) {
  return (
    <div className="bg-night text-white">
      <div className="container flex h-11 items-center justify-between gap-3">
        <Link
          href={brand.parent.hubPath}
          aria-label={`${brand.parent.name}: choose a section`}
          className="inline-flex h-11 min-w-0 items-center rounded-sm focus-visible:outline-white focus-visible:outline-offset-[-3px]"
        >
          <Wordmark tone="night" className="text-[17px]" />
        </Link>
        <nav aria-label="Choose a section" className="shrink-0">
          <ul className="relative flex items-center before:absolute before:inset-x-0 before:inset-y-1 before:rounded-full before:bg-white/10 before:content-['']">
            {TABS.map((tab) => {
              const isActive = tab.key === active;
              return (
                <li key={tab.key}>
                  <Link
                    href={tab.href}
                    aria-current={isActive ? "page" : undefined}
                    className="group relative inline-flex h-11 items-center rounded-full px-0.5 focus-visible:outline-white focus-visible:outline-offset-[-3px]"
                  >
                    <span
                      className={cn(
                        "inline-flex h-8 items-center rounded-full px-2.5 text-sm font-medium transition-colors sm:px-3.5",
                        isActive ? "bg-spark text-spark-foreground" : "text-white/80 group-hover:text-white"
                      )}
                    >
                      {tab.label}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}
