import { DirectoryFooter, DirectoryHeader, TestBanner } from "@/components/local/chrome";

/** Directory pages: the Pinelands Local header, test banner and footer. Micro sites (/local/b/…) have their own. */
export default function DirectoryLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <TestBanner />
      <DirectoryHeader />
      <main id="main" className="flex-1">
        {children}
      </main>
      <DirectoryFooter />
    </>
  );
}
