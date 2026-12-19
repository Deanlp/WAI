"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trackReceptionistEvent } from "@/app/(studio)/studio/ai-receptionist/actions";
import { WAITLIST_ANCHOR } from "@/lib/receptionist";

/** Counts one page view per visit to the page. No cookies, nothing about the visitor. */
export function TrackReceptionistView() {
  const sent = useRef(false);
  useEffect(() => {
    if (sent.current) return;
    sent.current = true;
    void trackReceptionistEvent("page_view");
  }, []);
  return null;
}

/** "Join the waitlist" button: jumps to the form and counts the click. */
export function JoinWaitlistButton({ source, className }: { source: string; className?: string }) {
  return (
    <Button asChild size="lg" className={className}>
      <Link href={`#${WAITLIST_ANCHOR}`} onClick={() => void trackReceptionistEvent("cta_click", source)}>
        Join the waitlist <ArrowRight aria-hidden="true" />
      </Link>
    </Button>
  );
}
