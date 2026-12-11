/**
 * Names, taglines, accents and base paths for Future Forward and its two sides.
 *
 * ⚠️ "Future Forward", "Skills" and "Studio" are WORKING NAMES, not signed off.
 * Change them here and they change everywhere (logo, switcher bar, page titles,
 * footers). Legal details stay in lib/site-config.ts.
 *
 * The accent hex values must match the [data-side] blocks in app/globals.css
 * (tests/brand.test.ts checks that they do, and checks text contrast).
 *
 * No path-alias imports in this file: the unit tests import it directly.
 */

export type Side = "skills" | "studio";

export const brand = {
  parent: {
    name: "Future Forward",
    /** Parent preview page, linked only from the wordmark in the switcher bar. */
    hubPath: "/hub",
  },
  skills: {
    key: "skills",
    /** Short label used in the switcher toggle. */
    label: "Skills",
    name: "Future Forward Skills",
    tagline: "Helping small businesses stop missing jobs on WhatsApp",
    /** Navy. White text on it is 14.4:1. */
    accent: "#1B2A41",
    basePath: "/",
  },
  studio: {
    key: "studio",
    label: "Studio",
    name: "Future Forward Studio",
    tagline: "Websites and automation for small businesses",
    /** Chocolate. White text on it is 12.6:1. */
    accent: "#4A2C1F",
    basePath: "/studio",
  },
  /** Shared black and grey base for both sides. */
  neutrals: {
    ink: "#141414",
    page: "#F4F4F2",
    card: "#FBFBFA",
    raised: "#E9E9E6",
    border: "#DCDCD8",
    input: "#B0B0AB",
    muted: "#5A5A5A",
    subtle: "#626262",
  },
} as const;

export const SIDES: Side[] = ["skills", "studio"];

/** /studio and anything under it is Studio. Everything else is Skills. */
export function sideFromPath(pathname: string | null | undefined): Side {
  if (!pathname) return "skills";
  return pathname === brand.studio.basePath || pathname.startsWith(`${brand.studio.basePath}/`) ? "studio" : "skills";
}
