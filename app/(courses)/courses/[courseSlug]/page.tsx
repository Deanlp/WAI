import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Lock, PlayCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CourseIcon } from "@/components/course/course-icon";
import { LessonContent } from "@/components/lesson/lesson-content";
import {
  courseProgress,
  getCompletedLessonIds,
  getCourseBySlug,
  getCourses,
  getLessonOutline,
  hasCourseAccess,
  lessonHref,
} from "@/lib/courses/queries";
import { getUser } from "@/lib/supabase/server";
import { FREE_COURSE_SLUGS, nextInPath, pathFor, placementFor } from "@/lib/courses/catalogue";
import { cn, formatZAR, minutesLabel } from "@/lib/utils";

type Props = { params: Promise<{ courseSlug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { courseSlug } = await params;
  const course = await getCourseBySlug(courseSlug);
  if (!course) return { title: "Course not found" };
  return { title: course.title, description: course.description };
}

export default async function CourseOverviewPage({ params }: Props) {
  const { courseSlug } = await params;
  const course = await getCourseBySlug(courseSlug);
  if (!course) notFound();

  const [user, outline, courses] = await Promise.all([getUser(), getLessonOutline(course.id), getCourses()]);
  const [access, completed] = await Promise.all([hasCourseAccess(course), getCompletedLessonIds(course.id)]);
  const progress = courseProgress(outline, completed);
  const first = outline[0];
  const totalMinutes = outline.reduce((sum, l) => sum + (l.duration_minutes ?? 0), 0);
  const minutesLeft = outline.filter((l) => !completed.has(l.id)).reduce((sum, l) => sum + (l.duration_minutes ?? 0), 0);
  const path = pathFor(course.slug);
  const bestFor = placementFor(course.slug)?.bestFor;
  const next = course.is_free ? undefined : nextInPath(course.slug, courses);
  const otherFree = course.is_free ? courses.find((c) => c.is_free && c.slug !== course.slug && (FREE_COURSE_SLUGS as readonly string[]).includes(c.slug)) : undefined;
  const started = access && progress.done > 0;

  // Primary call to action depends on login + enrolment state.
  let cta: { href: string; label: string; variant?: "default" | "success" };
  if (access && progress.nextLesson) {
    cta =
      progress.done === 0
        ? { href: lessonHref(course.slug, progress.nextLesson.slug), label: "Begin course" }
        : { href: lessonHref(course.slug, progress.nextLesson.slug), label: progress.percent === 100 ? "Review course" : "Continue", variant: "success" };
  } else if (course.is_free) {
    const target = first ? lessonHref(course.slug, first.slug) : `/courses/${course.slug}`;
    cta = { href: user ? target : `/signup?redirect=${encodeURIComponent(target)}`, label: "Begin course, free" };
  } else {
    cta = { href: `/checkout/${course.slug}`, label: `Buy for ${formatZAR(course.price_zar)}` };
  }

  const timeLine = started
    ? progress.percent === 100
      ? "All done"
      : `${minutesLabel(minutesLeft) ?? "A few minutes"} to go`
    : totalMinutes
      ? `About ${minutesLabel(totalMinutes)} in total`
      : course.duration_label;

  const facts: { label: string; value: React.ReactNode }[] = [
    ...(course.outcome ? [{ label: "You'll finish with", value: course.outcome }] : []),
    { label: "Time", value: course.duration_label ?? (totalMinutes ? minutesLabel(totalMinutes) : "Short") },
    {
      label: "Cost",
      value: course.is_free ? "Free. Create an account to save your progress." : `${formatZAR(course.price_zar)} once-off. Yours for life, paid securely with Payfast.`,
    },
    { label: "Works on", value: "Any phone with WhatsApp and a browser" },
    { label: "Data", value: "Text-first lessons. Videos are optional and only load if you tap play." },
    ...(path && !course.is_free ? [{ label: "Part of", value: <Link className="underline underline-offset-4" href={`/courses#${path.id}`}>{path.title}</Link> }] : []),
    ...(next ? [{ label: "Good next step", value: <Link className="underline underline-offset-4" href={`/courses/${next.slug}`}>{next.title}</Link> }] : []),
    ...(otherFree ? [{ label: "Also free", value: <Link className="underline underline-offset-4" href={`/courses/${otherFree.slug}`}>{otherFree.title}</Link> }] : []),
  ];

  return (
    <div className="container py-8 sm:py-12">
      <Breadcrumb
        items={[
          { label: "Learn", href: "/courses" },
          course.is_free ? { label: "Free courses", href: "/courses#free" } : path ? { label: path.title, href: `/courses#${path.id}` } : { label: "Courses", href: "/courses" },
          { label: course.title },
        ]}
      />

      {/* Header: title, promise, begin + progress, icon tile */}
      <header className="mt-6 flex items-start justify-between gap-8">
        <div className="min-w-0 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            {course.is_free ? <Badge variant="free">Free course</Badge> : <Badge variant="secondary">Learn at your own pace</Badge>}
            {access && !course.is_free && <Badge variant="success">Yours</Badge>}
          </div>
          <h1 className="mt-3 text-[34px] font-medium leading-[1.1] tracking-[-0.02em] sm:text-5xl">{course.title}</h1>
          <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{course.subtitle ?? course.description}</p>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <Button asChild size="lg" variant={cta.variant ?? "default"}>
              <Link href={cta.href}>
                {cta.label} <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <div className="min-w-0 sm:w-64">
              {access && (
                <Progress value={started ? progress.percent : 0} className="mb-1.5 h-1.5" aria-label={`${started ? progress.percent : 0}% complete`} />
              )}
              <p className="text-sm text-muted-foreground tabular">{timeLine}</p>
            </div>
          </div>
          {!user && (
            <p className="mt-3 text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link className="font-medium text-primary underline" href={`/login?redirect=${encodeURIComponent(`/courses/${course.slug}`)}`}>
                Log in
              </Link>
            </p>
          )}
        </div>
        <CourseIcon slug={course.slug} size="lg" className="hidden h-24 w-24 sm:inline-flex [&>svg]:h-10 [&>svg]:w-10" />
      </header>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_300px]">
        <div className="min-w-0 space-y-12">
          {/* Lessons, as a compact numbered list */}
          <section aria-labelledby="syllabus-heading">
            <div className="flex items-baseline justify-between gap-4 border-b pb-3">
              <h2 id="syllabus-heading" className="text-2xl font-medium tracking-[-0.01em]">
                Lessons
              </h2>
              <p className="text-sm text-subtle tabular">
                {outline.length} lessons{totalMinutes ? ` · ${minutesLabel(totalMinutes)}` : ""}
              </p>
            </div>
            <ol>
              {outline.map((lesson, i) => {
                const done = completed.has(lesson.id);
                const isNext = access && progress.nextLesson?.id === lesson.id && progress.percent < 100;
                const title = lesson.title.replace(/^(Lesson|Module)\s+\d+:\s*/i, "");
                const showSummary = lesson.summary && (i === 0 || access || !course.is_free);
                const body = (
                  <>
                    <span className="w-6 shrink-0 pt-0.5 text-lg text-subtle tabular">{i + 1}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-medium leading-snug">{title}</span>
                      {showSummary && <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{lesson.summary}</span>}
                    </span>
                    <span className="flex shrink-0 items-center gap-3 pt-0.5">
                      {lesson.duration_minutes ? (
                        <span className="hidden text-sm text-subtle tabular sm:inline">{minutesLabel(lesson.duration_minutes)}</span>
                      ) : null}
                      {done ? (
                        <CheckCircle2 className="h-5 w-5 text-success" aria-label="Done" />
                      ) : !access ? (
                        <Lock className="h-4 w-4 text-subtle" aria-label="Locked" />
                      ) : (
                        <PlayCircle className={cn("h-5 w-5", isNext ? "text-primary" : "text-subtle")} aria-label={isNext ? "Up next" : "Not started"} />
                      )}
                    </span>
                  </>
                );
                return (
                  <li key={lesson.id} className="border-b">
                    {access ? (
                      <Link
                        href={lessonHref(course.slug, lesson.slug)}
                        className={cn("-mx-3 flex items-start gap-4 rounded-lg px-3 py-4 transition-colors hover:bg-secondary/60", isNext && "bg-secondary/40")}
                      >
                        {body}
                      </Link>
                    ) : (
                      <div className="flex items-start gap-4 py-4">{body}</div>
                    )}
                  </li>
                );
              })}
            </ol>
            {!access && (
              <p className="mt-4 text-sm text-muted-foreground">
                {course.is_free ? "Create a free account to open the lessons and save your progress." : "Buy the course to open every lesson. Progress is saved as you go."}
              </p>
            )}
          </section>

          {course.overview_html && (
            <section aria-labelledby="about-heading">
              <h2 id="about-heading" className="border-b pb-3 text-2xl font-medium tracking-[-0.01em]">
                About this course
              </h2>
              <div className="mt-5">
                <LessonContent html={course.overview_html} />
              </div>
            </section>
          )}
        </div>

        {/* Fact column */}
        <aside className="lg:sticky lg:top-24 lg:self-start" aria-label="Course details">
          {bestFor && (
            <p className="mb-6 border-l-2 border-primary/40 pl-4 leading-relaxed">
              <span className="font-medium">Best for:</span> <span className="text-muted-foreground">{bestFor}</span>
            </p>
          )}
          <dl className="space-y-5">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="font-medium">{f.label}</dt>
                <dd className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{f.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 rounded-xl border bg-secondary/50 p-5">
            <p className="font-medium">Rather learn with people?</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Learn with a group on a live video call, or spend a day with us in Cape Town.
            </p>
            <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
              <Link href="/workshop" className="font-medium text-primary underline underline-offset-4">
                Live online
              </Link>
              <Link href="/setup-day" className="font-medium text-primary underline underline-offset-4">
                In person
              </Link>
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
