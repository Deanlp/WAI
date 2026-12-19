import type { Metadata, Viewport } from "next";
import { Instrument_Sans } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { SkipLink } from "@/components/layout/skip-link";
import { Toaster } from "@/components/ui/sonner";
import { brand } from "@/lib/brand";
import { siteConfig } from "@/lib/site-config";
import { appUrl } from "@/lib/env";

// Self-hosted by next/font: one variable woff2, Latin subset only (data-friendly).
const sans = Instrument_Sans({ subsets: ["latin"], display: "swap", variable: "--font-sans" });
// withAI display face for headlines and the wordmark: Bricolage Grotesque (SIL OFL 1.1),
// instanced to weights 700–800 and subset to Latin, about 33 KB.
const display = localFont({
  src: "./fonts/BricolageGrotesque-display.woff2",
  weight: "700 800",
  display: "swap",
  variable: "--font-display",
});

// Skills is the default route side; Studio (the agency) has its own layout. Studio overrides title and robots in app/(studio)/studio/layout.tsx.
export const metadata: Metadata = {
  metadataBase: new URL(appUrl()),
  title: { default: `${brand.skills.name} | Stop missing jobs on WhatsApp`, template: `%s | ${brand.skills.name}` },
  description: siteConfig.description,
  openGraph: { title: brand.skills.name, description: siteConfig.description, locale: "en_ZA", type: "website" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B1F3F",
};

/**
 * Each side brings its own chrome (switcher bar, header, footer, accent):
 * Skills route groups use <SkillsShell>, Studio uses app/(studio)/studio/layout.tsx.
 * That keeps Studio self-contained so it can later move to its own host.
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA" className={`${sans.variable} ${display.variable}`}>
      <body>
        <SkipLink />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
