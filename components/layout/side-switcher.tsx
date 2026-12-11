import Link from "next/link";
import { brand, SIDES, type Side } from "@/lib/brand";
import { cn } from "@/lib/utils";

/**
 * Thin bar above the site header on every page.
 * Left: the parent wordmark (to the /hub preview page).
 * Right: a two-option toggle, built as plain links so it works without JS.
 * `active` comes from the URL (see sideFromPath in lib/brand.ts); null on /hub.
 *
 * At go-live (FF-L1) each side moves to its own host and this becomes plain
 * cross-links: only the two hrefs change.
 */
export function SideSwitcher({ active }: { active: Side | null }) {
  return (
    <div className="bg-[#141414] text-white">
      <div className="container flex h-11 items-center justify-between gap-3">
        <Link
          href={brand.parent.hubPath}
          className="inline-flex h-11 items-center rounded-sm text-sm font-semibold tracking-[-0.01em] text-white focus-visible:outline-white focus-visible:outline-offset-[-3px]"
        >
          {brand.parent.name}
        </Link>
        <nav aria-label="Choose Skills or Studio">
          <ul className="relative flex items-center before:absolute before:inset-x-0 before:inset-y-1 before:rounded-full before:bg-white/10 before:content-['']">
            {SIDES.map((side) => {
              const isActive = side === active;
              return (
                <li key={side}>
                  <Link
                    href={brand[side].basePath}
                    aria-current={isActive ? "page" : undefined}
                    className="group relative inline-flex h-11 items-center rounded-full px-0.5 focus-visible:outline-white focus-visible:outline-offset-[-3px]"
                  >
                    <span
                      className={cn(
                        "inline-flex h-8 items-center rounded-full px-3.5 text-sm font-medium transition-colors",
                        isActive ? "bg-white text-[#141414]" : "text-white/80 group-hover:text-white"
                      )}
                    >
                      {brand[side].label}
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
