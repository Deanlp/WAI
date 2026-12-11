import type { Metadata, Viewport } from "next";
import { Instrument_Sans } from "next/font/google";
import "./globals.css";
import { SkipLink } from "@/components/layout/skip-link";
import { Toaster } from "@/components/ui/sonner";
import { brand } from "@/lib/brand";
import { siteConfig } from "@/lib/site-config";
import { appUrl } from "@/lib/env";

// Self-hosted by next/font: one variable woff2, Latin subset only (data-friendly).
const sans = Instrument_Sans({ subsets: ["latin"], display: "swap", variable: "--font-sans" });

// Skills is the default side. Studio overrides title and robots in app/(studio)/studio/layout.tsx.
export const metadata: Metadata = {
  metadataBase: new URL(appUrl()),
  title: { default: `${brand.skills.name} | Stop missing jobs on WhatsApp`, template: `%s | ${brand.skills.name}` },
  description: siteConfig.description,
  openGraph: { title: brand.skills.name, description: siteConfig.description, locale: "en_ZA", type: "website" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F4F4F2",
};

/**
 * Each side brings its own chrome (switcher bar, header, footer, accent):
 * Skills route groups use <SkillsShell>, Studio uses app/(studio)/studio/layout.tsx.
 * That keeps Studio self-contained so it can later move to its own host.
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA" className={sans.variable}>
      <body>
        <SkipLink />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
