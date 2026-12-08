import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, Clock, Lock, Target } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CourseProgress } from "@/components/course/course-progress";
import { DataFriendlyNotice } from "@/components/course/data-friendly-notice";
import { LessonContent } from "@/components/lesson/lesson-content";
import { LessonNavList } from "@/components/lesson/lesson-nav-list";
import {
  courseProgress,
  getCompletedLessonIds,
  getCourseBySlug,
  getLessonOutline,
  hasCourseAccess,
  lessonHref,
} from "@/lib/courses/queries";
import { getUser } from "@/lib/supabase/server";
import { pathFor, placementFor } from "@/lib/courses/catalogue";
import { formatZAR, minutesLabel } from "@/lib/utils";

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

  const [user, outline] = await Promise.all([getUser(), getLessonOutline(course.id)]);
  const [access, completed] = await Promise.all([hasCourseAccess(course), getCompletedLessonIds(course.id)]);
  const progress = courseProgress(outline, completed);
  const first = outline[0];
  const totalMinutes = outline.reduce((sum, l) => sum + (l.duration_minutes ?? 0), 0);
  const unit = course.is_free ? "lesson" : "module";
  const path = pathFor(course.slug);
  const bestFor = placementFor(course.slug)?.bestFor;

  // Primary call to action depends on login + enrolment state.
  let cta: { href: string; label: string; variant?: "default" | "success" };
  if (access && progress.nextLesson) {
    cta =
      progress.done === 0
        ? { href: lessonHref(course.slug, progress.nextLesson.slug), label: "Start course" }
        : { href: lessonHref(course.slug, progress.nextLesson.slug), label: progress.percent === 100 ? "Review course" : "Continue", variant: "success" };
  } else if (course.is_free) {
    const target = first ? lessonHref(course.slug, first.slug) : `/courses/${course.slug}`;
    cta = { href: user ? target : `/signup?redirect=${encodeURIComponent(target)}`, label: "Start course – free" };
  } else {
    cta = { href: `/checkout/${course.slug}`, label: `Buy for ${formatZAR(course.price_zar)}` };
  }

  return (
    <div className="container py-8 sm:py-12">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Courses", href: "/courses" },
          ...(path ? [{ label: path.title, href: `/courses#${path.id}` }] : []),
          { label: course.title },
        ]}
      />

      <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_360px]">
        <div className="min-w-0 space-y-8">
          <header>
            <div className="flex flex-wrap items-center gap-2">
              {course.is_free ? <Badge variant="free">Free course</Badge> : <Badge variant="secondary">{formatZAR(course.price_zar)} once-off</Badge>}
              {access && !course.is_free && <Badge variant="success">Enrolled</Badge>}
            </div>
            <h1 className="mt-3 text-3xl font-medium tracking-[-0.01em] sm:text-4xl">{course.title}</h1>
            {course.subtitle && <p className="mt-1 text-lg font-medium text-primary">{course.subtitle}</p>}
            <p className="mt-3 text-lg text-muted-foreground">{course.description}</p>
            {bestFor && (
              <p className="mt-4 border-l-2 border-primary/40 pl-4 leading-relaxed">
                <span className="font-medium">Best for:</span> <span className="text-muted-foreground">{bestFor}</span>
              </p>
            )}
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
              {course.duration_label && (
                <li className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4" aria-hidden="true" /> {course.duration_label}
                </li>
              )}
              <li className="inline-flex items-center gap-1.5">
                <BookOpen className="h-4 w-4" aria-hidden="true" /> {outline.length} {unit}s
              </li>
              {course.outcome && (
                <li className="inline-flex items-start gap-1.5">
                  <Target className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /> {course.outcome}
                </li>
              )}
            </ul>
          </header>

          {access && outline.length > 0 && <CourseProgress {...progress} />}

          <DataFriendlyNotice />

          {course.overview_html && <LessonContent html={course.overview_html} />}

          <section aria-labelledby="syllabus-heading">
            <h2 id="syllabus-heading" className="text-2xl font-medium">
              What&apos;s inside
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {outline.length} {unit}s{totalMinutes ? ` · about ${minutesLabel(totalMinutes)} of reading and doing` : ""}
            </p>
            <ol className="mt-4 space-y-3">
              {outline.map((lesson, i) => {
                const done = completed.has(lesson.id);
                return (
                  <li key={lesson.id}>
                    <Card>
                      <CardHeader className="p-4 sm:p-5">
                        <div className="flex items-start justify-between gap-3">
                          <CardTitle className="text-base">
                            {access ? (
                              <Link href={lessonHref(course.slug, lesson.slug)} className="hover:underline">
                                {lesson.title}
                              </Link>
                            ) : (
                              lesson.title
                            )}
                          </CardTitle>
                          {done ? (
                            <Badge variant="success">Done</Badge>
                          ) : !access ? (
                            <Lock className="h-4 w-4 shrink-0 text-muted-foreground" aria-label="Locked" />
                          ) : null}
                        </div>
                        {lesson.duration_minutes ? (
                          <p className="text-xs text-muted-foreground">{minutesLabel(lesson.duration_minutes)}</p>
                        ) : null}
                        {/* Free course: lesson 1 summary is previewable without logging in. Paid: summaries teased for all. */}
                        {lesson.summary && (i === 0 || access || !course.is_free) && (
                          <p className="pt-1 text-sm text-muted-foreground">{lesson.summary}</p>
                        )}
                      </CardHeader>
                    </Card>
                  </li>
                );
              })}
            </ol>
          </section>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start" aria-label="Course actions">
          <Card>
            <CardHeader>
              <p className="text-3xl font-medium tabular">{formatZAR(course.price_zar)}</p>
              <p className="text-sm text-muted-foreground">
                {course.is_free ? "Free forever. Just create an account to track your progress." : "Once-off payment. Lifetime access. Pay securely with Payfast."}
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button asChild size="lg" className="w-full" variant={cta.variant ?? "default"}>
                <Link href={cta.href}>
                  {cta.label} <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              {!user && (
                <p className="text-center text-sm text-muted-foreground">
                  Already have an account?{" "}
                  <Link className="font-medium text-primary underline" href={`/login?redirect=${encodeURIComponent(`/courses/${course.slug}`)}`}>
                    Log in
                  </Link>
                </p>
              )}
              {access && outline.length > 0 && (
                <div className="border-t pt-4">
                  <LessonNavList courseSlug={course.slug} lessons={outline} completedIds={Array.from(completed)} />
                </div>
              )}
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
