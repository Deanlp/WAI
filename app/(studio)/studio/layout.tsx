import type { Metadata } from "next";
import { SideSwitcher } from "@/components/layout/side-switcher";
import { StudioHeader } from "@/components/studio/studio-header";
import { StudioFooter } from "@/components/studio/studio-footer";
import { brand } from "@/lib/brand";

/**
 * Studio is self-contained: its own layout, header, footer and accent.
 * At go-live (FF-L1) a Studio hostname can be mapped to /studio in middleware.ts.
 */
export const metadata: Metadata = {
  // absolute: the Skills title template from the root layout must not apply here.
  title: { absolute: `${brand.studio.name} | ${brand.studio.tagline}`, template: `%s | ${brand.studio.name}` },
  description:
    "I build websites and automations for small South African service businesses, so enquiries, quotes and invoices stop slipping through.",
  openGraph: { title: brand.studio.name, locale: "en_ZA", type: "website" },
  // Not indexed until launch.
  robots: { index: false, follow: false },
};

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return (
    <div data-side="studio" className="flex min-h-screen flex-col">
      <SideSwitcher active="studio" />
      <StudioHeader />
      <main id="main" className="flex-1">
        {children}
      </main>
      <StudioFooter />
    </div>
  );
}
