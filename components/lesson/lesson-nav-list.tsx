import Link from "next/link";
import { CheckCircle2, Circle, PlayCircle } from "lucide-react";
import { cn, minutesLabel } from "@/lib/utils";
import { lessonHref } from "@/lib/courses/queries";
import type { LessonOutlineRow } from "@/lib/supabase/types";

type Props = {
  courseSlug: string;
  lessons: LessonOutlineRow[];
  completedIds: string[];
  currentLessonId?: string;
  linkable?: boolean;
};

/** Ordered lesson list with completion ticks. Used in the desktop sidebar, mobile accordion and course outline. */
export function LessonNavList({ courseSlug, lessons, completedIds, currentLessonId, linkable = true }: Props) {
  const completed = new Set(completedIds);
  return (
    <ol className="space-y-1">
      {lessons.map((lesson) => {
        const isDone = completed.has(lesson.id);
        const isCurrent = lesson.id === currentLessonId;
        const Icon = isDone ? CheckCircle2 : isCurrent ? PlayCircle : Circle;
        const inner = (
          <>
            <Icon
              className={cn("mt-0.5 h-5 w-5 shrink-0", isDone ? "text-success" : isCurrent ? "text-primary" : "text-muted-foreground")}
              aria-hidden="true"
            />
            <span className="flex-1">
              <span className="block">{lesson.title}</span>
              {lesson.duration_minutes ? (
                <span className="block text-xs text-muted-foreground">{minutesLabel(lesson.duration_minutes)}</span>
              ) : null}
            </span>
            <span className="sr-only">{isDone ? "(completed)" : "(not completed)"}</span>
          </>
        );
        const cls = cn(
          "flex items-start gap-2.5 rounded-md px-2.5 py-2 text-sm",
          isCurrent ? "bg-accent font-semibold text-accent-foreground" : linkable && "hover:bg-muted"
        );
        return (
          <li key={lesson.id}>
            {linkable ? (
              <Link href={lessonHref(courseSlug, lesson.slug)} className={cls} aria-current={isCurrent ? "page" : undefined}>
                {inner}
              </Link>
            ) : (
              <div className={cls}>{inner}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
