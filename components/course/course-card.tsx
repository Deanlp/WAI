import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CourseIcon } from "@/components/course/course-icon";
import { cn, formatZAR, percent } from "@/lib/utils";
import type { CourseSummary } from "@/lib/courses/queries";
import { placementFor } from "@/lib/courses/catalogue";

type Props = {
  course: CourseSummary;
  enrolled?: boolean;
  /** Lessons done, when the visitor is logged in and has started. */
  done?: number;
  /** Hide the "Best for" line (e.g. on the dashboard, where it's already their course). */
  showBestFor?: boolean;
};

/**
 * Course card, Kaggle-Learn style: title with an icon tile, what you'll finish
 * with, who it's for, a slim progress bar once started, and one action.
 * The whole card opens the course page; the action button sits above that link.
 */
export function CourseCard({ course, enrolled = false, done = 0, showBestFor = true }: Props) {
  const href = `/courses/${course.slug}`;
  const bestFor = placementFor(course.slug)?.bestFor;
  const owned = course.is_free || enrolled;
  const total = course.lesson_count;
  const pct = percent(done, total);
  const started = owned && done > 0;

  let action: { href: string; label: string; variant: "default" | "outline" | "success" };
  if (started) action = { href, label: pct === 100 ? "Review" : "Continue", variant: "success" };
  else if (owned) action = { href, label: course.is_free ? "Start free" : "Start", variant: "default" };
  else action = { href: `/checkout/${course.slug}`, label: "Buy", variant: "default" };

  return (
    <article className="group relative flex h-full flex-col rounded-xl border bg-card p-5 transition-colors hover:border-foreground/25 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-lg font-medium leading-snug">
          <Link href={href} className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none">
            {course.title}
          </Link>
        </h3>
        <CourseIcon slug={course.slug} />
      </div>

      {course.outcome ? (
        <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
          <span className="font-medium text-foreground">You&apos;ll finish with:</span> {course.outcome}
        </p>
      ) : (
        <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{course.description}</p>
      )}

      {showBestFor && bestFor && (
        <p className="mt-3 border-l-2 border-primary/40 pl-3 text-sm leading-relaxed">
          <span className="font-medium">Best for:</span> <span className="text-muted-foreground">{bestFor}</span>
        </p>
      )}

      <div className="mt-auto pt-5">
        {started ? (
          <div className="mb-4">
            <Progress value={pct} className="h-1.5" aria-label={`${pct}% complete`} />
            <p className="mt-1.5 text-xs text-muted-foreground tabular">
              {done} of {total} done
            </p>
          </div>
        ) : (
          <ul className="mb-4 flex flex-wrap gap-x-4 gap-y-1 text-sm text-subtle tabular">
            {course.duration_label && (
              <li className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" /> {course.duration_label}
              </li>
            )}
            <li className="inline-flex items-center gap-1.5">
              <BookOpen className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" /> {total} lessons
            </li>
          </ul>
        )}
        <div className="flex items-center justify-between gap-3 border-t pt-4">
          <span className={cn("font-medium tabular", course.is_free && "text-[hsl(142_72%_24%)]")}>
            {enrolled && !course.is_free ? "Yours" : formatZAR(course.price_zar)}
            {!owned && <span className="ml-1.5 text-sm font-normal text-subtle">once-off</span>}
          </span>
          <Button asChild size="sm" variant={action.variant} className="relative z-10">
            <Link href={action.href} aria-label={!owned ? `Buy ${course.title} for ${formatZAR(course.price_zar)}` : undefined}>
              {action.label} <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
