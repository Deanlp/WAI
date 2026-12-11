import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SkillsShell } from "@/components/layout/skills-shell";

// Root boundary: it replaces the route-group layouts, so it brings the Skills chrome itself.
export default function NotFound() {
  return (
    <SkillsShell>
      <div className="container flex max-w-lg flex-col items-center gap-4 py-20 text-center">
        <h1 className="text-2xl font-medium">Page not found</h1>
        <p className="text-muted-foreground">We couldn&apos;t find that page. It may have moved.</p>
        <div className="flex gap-2">
          <Button asChild>
            <Link href="/courses">Browse courses</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/">Home</Link>
          </Button>
        </div>
      </div>
    </SkillsShell>
  );
}
