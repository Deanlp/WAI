import { SideSwitcher } from "@/components/layout/side-switcher";

/** Parent preview page: neither side is active, so the toggle marks neither. */
export default function HubLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <SideSwitcher active={null} />
      <main id="main" className="flex flex-1">
        {children}
      </main>
    </div>
  );
}
