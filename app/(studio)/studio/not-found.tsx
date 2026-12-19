import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BOOK_A_CALL } from "@/lib/studio";

export default function StudioNotFound() {
  return (
    <div className="container flex max-w-lg flex-col items-center gap-4 py-20 text-center">
      <h1 className="text-2xl font-medium">Page not found</h1>
      <p className="text-muted-foreground">We couldn&apos;t find that page. It may have moved.</p>
      <div className="flex gap-2">
        <Button asChild>
          <Link href="/studio">Studio home</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href={BOOK_A_CALL}>Book a call</Link>
        </Button>
      </div>
    </div>
  );
}
