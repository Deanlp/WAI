"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2, Loader2, PartyPopper } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/sonner";
import { markLessonComplete } from "@/app/(courses)/actions";

type Props = {
  lessonId: string;
  initiallyComplete: boolean;
  nextHref: string | null;
  nextTitle: string | null;
  courseHref: string;
};

export function MarkCompleteButton({ lessonId, initiallyComplete, nextHref, nextTitle, courseHref }: Props) {
  const [complete, setComplete] = useState(initiallyComplete);
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  function onClick() {
    startTransition(async () => {
      const result = await markLessonComplete({ lessonId });
      if (!result.ok) {
        toast.error(result.error);
        return;
      }
      setComplete(true);
      toast.success(nextHref ? "Lesson complete – nice work! On to the next one." : "Course complete – well done! 🎉");
      router.refresh();
    });
  }

  return (
    <section
      aria-label="Lesson completion"
      className="flex flex-col gap-3 rounded-xl border bg-muted/50 p-4 sm:flex-row sm:items-center sm:justify-between"
    >
      <div aria-live="polite">
        {complete ? (
          <p className="inline-flex items-center gap-2 font-semibold text-[hsl(142_72%_24%)]">
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" /> Completed
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">Done with this lesson? Mark it complete to track your progress.</p>
        )}
      </div>
      <div className="flex flex-col gap-2 sm:flex-row">
        {!complete && (
          <Button size="lg" variant="success" onClick={onClick} disabled={pending}>
            {pending ? <Loader2 className="animate-spin" aria-hidden="true" /> : <CheckCircle2 aria-hidden="true" />}
            {pending ? "Saving…" : "Mark as complete"}
          </Button>
        )}
        {nextHref ? (
          complete ? (
            <Button asChild size="lg">
              <Link href={nextHref} aria-label={nextTitle ? `Next lesson: ${nextTitle}` : "Next lesson"}>
                Next lesson <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          ) : (
            <Button size="lg" variant="outline" disabled aria-disabled="true" title="Mark this lesson complete first">
              Next lesson <ArrowRight aria-hidden="true" />
            </Button>
          )
        ) : complete ? (
          <Button asChild size="lg">
            <Link href={courseHref}>
              <PartyPopper aria-hidden="true" /> Back to course
            </Link>
          </Button>
        ) : null}
      </div>
    </section>
  );
}
