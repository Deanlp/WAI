import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CourseIcon } from "@/components/course/course-icon";
import { FormatTiles } from "@/components/learn/format-tiles";
import { FREE_COURSE_SLUGS, nextInPath } from "@/lib/courses/catalogue";
import { formatMeta } from "@/lib/courses/format-meta";
import type { CourseSummary } from "@/lib/courses/queries";
import { formatZAR } from "@/lib/utils";

/**
 * Shown under the last lesson of a course: where to go next. A free course
 * points to the other free course and the first paid course on its topic;
 * a paid course points to the next course on the same topic. Then the three
 * ways to learn.
 */
export function CourseFinish({ course, courses }: { course: Pick<CourseSummary, "slug" | "title" | "is_free">; courses: CourseSummary[] }) {
  const suggestions: CourseSummary[] = [];
  if (course.is_free) {
    const otherFree = courses.find((c) => c.slug !== course.slug && (FREE_COURSE_SLUGS as readonly string[]).includes(c.slug));
    if (otherFree) suggestions.push(otherFree);
  }
  const next = nextInPath(course.slug, courses);
  if (next && course.slug !== "how-ai-works") suggestions.push(next);

  return (
    <section aria-labelledby="finish-heading" className="rounded-xl border bg-secondary/50 p-5 sm:p-6">
      <h2 id="finish-heading" className="text-xl font-medium tracking-[-0.01em]">
        That&apos;s the last lesson. What&apos;s next?
      </h2>
      {suggestions.length > 0 && (
        <ul className="mt-4 space-y-3">
          {suggestions.map((c) => (
            <li key={c.slug}>
              <Link href={`/courses/${c.slug}`} className="group flex items-center gap-4 rounded-xl border bg-card p-4 hover:border-foreground/25">
                <CourseIcon slug={c.slug} />
                <span className="min-w-0 flex-1">
                  <span className="block font-medium leading-snug">{c.title}</span>
                  <span className="block text-sm text-muted-foreground">{c.is_free ? "Free course" : `${formatZAR(c.price_zar)} · learn at your own pace`}</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-6 text-sm font-medium text-subtle">Or keep learning another way</p>
      <FormatTiles meta={formatMeta(courses)} compact className="mt-3" />
    </section>
  );
}
