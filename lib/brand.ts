/**
 * Names, taglines, accents and base paths for withAI and its two sides.
 * Brand rules: docs/brand/BRAND-GUIDE.md.
 *
 * withAI Studio (the agency) is the main business; withAI Skills (courses,
 * workshops, Setup Days) is the do-it-yourself option.
 * Change names here and they change everywhere (logo, switcher bar, page
 * titles, footers). Legal details stay in lib/site-config.ts.
 *
 * The accent hex values must match the [data-side] blocks in app/globals.css
 * (tests/brand.test.ts checks that they do, and checks text contrast).
 *
 * No path-alias imports in this file: the unit tests import it directly.
 */

export type Side = "skills" | "studio";

export const brand = {
  parent: {
    name: "withAI",
    /** Parent preview page, linked only from the wordmark in the switcher bar. */
    hubPath: "/hub",
  },
  skills: {
    key: "skills",
    /** Short label used in the switcher toggle. */
    label: "Skills",
    name: "withAI Skills",
    tagline: "Learn to stop missing jobs on WhatsApp",
    /** Plum (Wada #168, sharpened). White text on it is 6.4:1; on paper 6.0:1. Never on ink (2.5:1). */
    accent: "#964362",
    basePath: "/",
  },
  studio: {
    key: "studio",
    label: "Studio",
    name: "withAI Studio",
    tagline: "Websites and automation built for your business",
    /** Ink (Wada #168, sharpened). White text on it is 16.3:1. */
    accent: "#012333",
    basePath: "/studio",
  },
  /** The spark: lemon fills only (AI tile, marker underline and CTAs on ink). Never text or lines on light grounds (1.1:1 on paper). */
  spark: "#FAED03",
  /** Shared warm paper base for both sides (Wada #168 paper, sharpened). */
  neutrals: {
    ink: "#141414",
    page: "#F8F8E7",
    card: "#FDFDF6",
    raised: "#ECEBD8",
    border: "#DAD9C4",
    /** Control edges: 3:1 on page (WCAG 1.4.11). */
    input: "#84836F",
    muted: "#5A5A52",
    subtle: "#62625A",
  },
} as const;

export const SIDES: Side[] = ["skills", "studio"];

/**
 * Tabs in the switcher bar: the two sides plus test sections. A test section
 * (like "local", the Pinelands Local micro sites at /local, see lib/local.ts)
 * gets a tab for review only. It isn't a "side": no hub card, no error chrome,
 * and it moves to its own domain at go-live.
 */
export type Tab = Side | "local";
export const TABS: { key: Tab; label: string; href: string }[] = [
  // Studio first: the agency is the main business.
  { key: "studio", label: brand.studio.label, href: brand.studio.basePath },
  { key: "skills", label: brand.skills.label, href: brand.skills.basePath },
  // Keep href in step with LOCAL.basePath in lib/local.ts (tests check it).
  { key: "local", label: "Local", href: "/local" },
];

/** /studio and anything under it is Studio. Everything else is Skills. */
export function sideFromPath(pathname: string | null | undefined): Side {
  if (!pathname) return "skills";
  return pathname === brand.studio.basePath || pathname.startsWith(`${brand.studio.basePath}/`) ? "studio" : "skills";
}
