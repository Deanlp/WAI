import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CourseCard } from "@/components/course/course-card";
import { CourseIcon } from "@/components/course/course-icon";
import { FormatTiles } from "@/components/learn/format-tiles";
import { getCourses, lessonHref, type CourseSummary } from "@/lib/courses/queries";
import { FREE_COURSE_SLUGS, coursePlacement, nextInPath } from "@/lib/courses/catalogue";
import { formatMeta } from "@/lib/courses/format-meta";
import { createClient, getUser } from "@/lib/supabase/server";
import { minutesLabel, percent } from "@/lib/utils";

export const metadata: Metadata = { title: "Your learning", robots: { index: false } };

const isPromotedFree = (slug: string) => (FREE_COURSE_SLUGS as readonly string[]).includes(slug);

export default async function DashboardPage() {
  const user = await getUser();
  if (!user) redirect("/login?redirect=/dashboard");

  const supabase = await createClient();
  const [courses, { data: enrollments }, { data: progressRows }, { data: outlines }] = await Promise.all([
    getCourses(),
    supabase.from("enrollments").select("course_id").eq("user_id", user.id).eq("status", "active"),
    supabase.from("user_progress").select("lesson_id, course_id").eq("user_id", user.id),
    supabase.from("lesson_outlines").select("id, course_id, slug, order, duration_minutes").order("order"),
  ]);

  const enrolled = new Set((enrollments ?? []).map((e) => e.course_id));
  const completed = new Set((progressRows ?? []).map((p) => p.lesson_id));

  // Both free courses are always here once you have an account, then every other course you're
  // enrolled in (bought, or a course that used to be free and you'd already started).
  const free = FREE_COURSE_SLUGS.map((slug) => courses.find((c) => c.slug === slug)).filter((c): c is CourseSummary => Boolean(c));
  const owned = courses.filter((c) => !isPromotedFree(c.slug) && enrolled.has(c.id));
  const myCourses = [...free, ...owned];

  const rows = myCourses.map((course) => {
    const lessons = (outlines ?? []).filter((l) => l.course_id === course.id);
    const done = lessons.filter((l) => completed.has(l.id)).length;
    const pct = percent(done, lessons.length);
    const next = lessons.find((l) => !completed.has(l.id)) ?? lessons[0];
    const minutesLeft = lessons.filter((l) => !completed.has(l.id)).reduce((s, l) => s + (l.duration_minutes ?? 0), 0);
    return { course, done, total: lessons.length, pct, next, minutesLeft };
  });
  // Courses in progress first, then not started, then finished.
  const rank = (r: (typeof rows)[number]) => (r.pct === 100 ? 2 : r.done > 0 ? 0 : 1);
  rows.sort((a, b) => rank(a) - rank(b));

  // Suggestions: the next course on the topic of each course you've started, else the
  // first paid course on catching enquiries.
  const mine = new Set(myCourses.map((c) => c.slug));
  const suggestions: CourseSummary[] = [];
  // How AI Works sits with the personal courses; it shouldn't lead to a CV course.
  for (const r of rows.filter((r) => r.done > 0 && r.course.slug !== "how-ai-works")) {
    const n = nextInPath(r.course.slug, courses);
    if (n && !mine.has(n.slug) && !suggestions.some((s) => s.slug === n.slug)) suggestions.push(n);
  }
  if (suggestions.length === 0) {
    const first = courses.find((c) => !c.is_free && coursePlacement[c.slug]?.path === "enquiries" && !mine.has(c.slug));
    if (first) suggestions.push(first);
  }

  return (
    <div className="container py-8 sm:py-12">
      <h1 className="text-3xl font-medium tracking-[-0.02em] sm:text-4xl">Your learning</h1>
      <p className="mt-2 text-muted-foreground">Pick up where you left off. Your progress is saved after every lesson.</p>

      <section aria-labelledby="my-courses" className="mt-10">
        <h2 id="my-courses" className="border-b pb-3 text-xl font-medium">
          My courses
        </h2>
        <ul>
          {rows.map(({ course, done, total, pct, next, minutesLeft }) => (
            <li key={course.id} className="border-b">
              <div className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:gap-6">
                <div className="flex min-w-0 flex-1 items-start gap-4">
                  <CourseIcon slug={course.slug} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link href={`/courses/${course.slug}`} className="font-medium leading-snug hover:underline">
                        {course.title}
                      </Link>
                      {course.is_free && <Badge variant="free">Free</Badge>}
                      {pct === 100 && <Badge variant="outline">Completed</Badge>}
                    </div>
                    <div className="mt-2 flex items-center gap-3">
                      <Progress value={pct} className="h-1.5 max-w-xs" aria-label={`${course.title}: ${pct}% complete`} />
                      <span className="shrink-0 text-xs text-muted-foreground tabular">
                        {done} of {total}
                        {done > 0 && pct < 100 && minutesLeft ? ` · ${minutesLabel(minutesLeft)} to go` : ""}
                      </span>
                    </div>
                  </div>
                </div>
                {next && (
                  <Button asChild variant={done > 0 && pct < 100 ? "success" : pct === 100 ? "outline" : "default"} className="w-full sm:w-auto">
                    <Link href={lessonHref(course.slug, next.slug)}>
                      {pct === 100 ? "Review" : done > 0 ? "Continue" : "Start"} <ArrowRight aria-hidden="true" />
                    </Link>
                  </Button>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      {suggestions.length > 0 && (
        <section aria-labelledby="suggested" className="mt-14">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="suggested" className="text-xl font-medium">
              Suggested next
            </h2>
            <Link href="/courses#own-pace" className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground">
              All courses
            </Link>
          </div>
          <ul className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {suggestions.slice(0, 3).map((course) => (
              <li key={course.id}>
                <CourseCard course={course} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="ways" className="mt-14">
        <h2 id="ways" className="text-xl font-medium">
          Keep learning
        </h2>
        <FormatTiles meta={formatMeta(courses)} className="mt-4" />
      </section>
    </div>
  );
}
