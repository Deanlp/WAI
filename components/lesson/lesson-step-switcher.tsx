import Link from "next/link";
import { CheckCircle2, ChevronDown, Circle, PlayCircle } from "lucide-react";
import { CourseIcon } from "@/components/course/course-icon";
import { lessonHref } from "@/lib/courses/queries";
import type { LessonOutlineRow } from "@/lib/supabase/types";
import { cn, minutesLabel } from "@/lib/utils";

type Props = {
  courseSlug: string;
  courseTitle: string;
  lessons: LessonOutlineRow[];
  completedIds: string[];
  currentLessonId: string;
};

/**
 * Header card on every lesson: the course, and "Lesson 2 of 6 ▾", which opens
 * the full lesson list. Plain <details>, so it works without JavaScript.
 */
export function LessonStepSwitcher({ courseSlug, courseTitle, lessons, completedIds, currentLessonId }: Props) {
  const completed = new Set(completedIds);
  const index = lessons.findIndex((l) => l.id === currentLessonId);
  return (
    <details className="group relative rounded-xl border bg-card">
      <summary className="flex cursor-pointer list-none items-center gap-3 rounded-xl p-3 pr-4 [&::-webkit-details-marker]:hidden">
        <CourseIcon slug={courseSlug} size="sm" />
        <span className="min-w-0 flex-1">
          <span className="block text-xs text-subtle">Course</span>
          <span className="block truncate text-sm font-medium">{courseTitle}</span>
        </span>
        <span className="text-right">
          <span className="block text-xs text-subtle">Lesson</span>
          <span className="inline-flex items-center gap-1 text-sm font-medium tabular">
            {index + 1} of {lessons.length}
            <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
          </span>
        </span>
      </summary>
      <ol className="max-h-[60vh] overflow-y-auto border-t p-2">
        {lessons.map((lesson, i) => {
          const isDone = completed.has(lesson.id);
          const isCurrent = lesson.id === currentLessonId;
          const Icon = isDone ? CheckCircle2 : isCurrent ? PlayCircle : Circle;
          return (
            <li key={lesson.id}>
              <Link
                href={lessonHref(courseSlug, lesson.slug)}
                aria-current={isCurrent ? "page" : undefined}
                className={cn("flex items-start gap-3 rounded-lg px-3 py-2.5 text-sm hover:bg-secondary/70", isCurrent && "bg-secondary font-medium")}
              >
                <span className="w-4 shrink-0 text-subtle tabular">{i + 1}</span>
                <span className="flex-1">{lesson.title.replace(/^(Lesson|Module)\s+\d+:\s*/i, "")}</span>
                {lesson.duration_minutes ? <span className="shrink-0 text-xs text-subtle tabular">{minutesLabel(lesson.duration_minutes)}</span> : null}
                <Icon className={cn("h-4 w-4 shrink-0", isDone ? "text-success" : isCurrent ? "text-primary" : "text-subtle")} aria-label={isDone ? "Done" : "Not done"} />
              </Link>
            </li>
          );
        })}
      </ol>
    </details>
  );
}
