import { SideSwitcher } from "./side-switcher";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";

/**
 * Page chrome for the Skills side (the learning site): switcher bar, header,
 * footer, and the navy accent via data-side. Used by every Skills route group
 * layout and by the root not-found page.
 */
export function SkillsShell({ children }: { children: React.ReactNode }) {
  return (
    <div data-side="skills" className="flex min-h-screen flex-col">
      <SideSwitcher active="skills" />
      <SiteHeader />
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
