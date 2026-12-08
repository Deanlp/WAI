import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { CourseProgress } from "@/components/course/course-progress";
import { CourseFinish } from "@/components/course/course-finish";
import { LessonContent } from "@/components/lesson/lesson-content";
import { LessonStepSwitcher } from "@/components/lesson/lesson-step-switcher";
import { MarkCompleteButton } from "@/components/lesson/mark-complete-button";
import { TableOfContents } from "@/components/lesson/table-of-contents";
import { VideoEmbed } from "@/components/lesson/video-embed";
import { withHeadingIds } from "@/lib/courses/toc";
import {
  courseProgress,
  getCompletedLessonIds,
  getCourseBySlug,
  getCourses,
  getLessonOutline,
  hasCourseAccess,
  lessonHref,
} from "@/lib/courses/queries";
import { youtubeEmbedUrl } from "@/lib/courses/video";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient, getUser } from "@/lib/supabase/server";
import { minutesLabel } from "@/lib/utils";

type Props = { params: Promise<{ courseSlug: string; lessonSlug: string }> };

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;
  const course = await getCourseBySlug(params.courseSlug);
  if (!course) return { title: "Lesson not found" };
  const outline = await getLessonOutline(course.id);
  const lesson = outline.find((l) => l.slug === params.lessonSlug);
  return { title: lesson ? `${lesson.title} – ${course.title}` : course.title, robots: { index: false } };
}

async function resolveVideo(url: string | null, type: "youtube" | "mp4" | null, title: string) {
  if (!url) return null;
  if (type === "youtube" || /youtu\.?be/.test(url)) {
    const yt = youtubeEmbedUrl(url);
    return yt ? ({ type: "youtube", embedUrl: yt.embed, title } as const) : null;
  }
  if (/^https?:\/\//.test(url)) return { type: "mp4", src: url, title } as const;
  // Storage path in the private course-assets bucket (e.g. "videos/L1_pick_your_lead.mp4").
  // Access was already checked above, so sign a short-lived URL.
  try {
    const { data } = await createAdminClient().storage.from("course-assets").createSignedUrl(url, 60 * 60 * 3);
    return data?.signedUrl ? ({ type: "mp4", src: data.signedUrl, title } as const) : null;
  } catch {
    return null;
  }
}

export default async function LessonPage(props: Props) {
  const params = await props.params;
  const course = await getCourseBySlug(params.courseSlug);
  if (!course) notFound();

  const here = lessonHref(course.slug, params.lessonSlug);

  // 1. Must be logged in (free and paid).
  const user = await getUser();
  if (!user) redirect(`/login?redirect=${encodeURIComponent(here)}`);

  // 2. Paid courses need an active enrolment – checked server-side before any content is fetched.
  if (!(await hasCourseAccess(course))) redirect(`/checkout/${course.slug}`);

  const supabase = await createClient();

  // 3. Free course: record an implicit enrolment on first visit (idempotent) so it shows on the dashboard.
  if (course.is_free) {
    await supabase.rpc("enrol_in_free_course", { p_course_id: course.id });
  }

  // 4. Fetch lesson content (RLS enforces access a second time).
  const [{ data: lesson }, outline, completed, courses] = await Promise.all([
    supabase.from("lessons").select("*").eq("course_id", course.id).eq("slug", params.lessonSlug).maybeSingle(),
    getLessonOutline(course.id),
    getCompletedLessonIds(course.id),
    getCourses(),
  ]);
  if (!lesson) notFound();

  const index = outline.findIndex((l) => l.id === lesson.id);
  const prev = index > 0 ? outline[index - 1] : null;
  const next = index >= 0 && index < outline.length - 1 ? outline[index + 1] : null;
  const progress = courseProgress(outline, completed);
  const video = await resolveVideo(lesson.video_url, lesson.video_type, lesson.title);
  const courseHref = `/courses/${course.slug}`;
  const completedIds = Array.from(completed);
  const { html: contentHtml, toc } = withHeadingIds(lesson.content_html);
  const title = lesson.title.replace(/^(Lesson|Module)\s+\d+:\s*/i, "");

  return (
    <div className="container py-6 sm:py-10">
      <Breadcrumb
        items={[
          { label: "Learn", href: "/courses" },
          { label: course.title, href: courseHref },
          { label: `Lesson ${index + 1}` },
        ]}
      />

      <div className="mt-5 grid gap-10 lg:grid-cols-[minmax(0,1fr)_260px] xl:gap-14">
        <article className="min-w-0 max-w-[46rem] space-y-6">
          <LessonStepSwitcher
            courseSlug={course.slug}
            courseTitle={course.title}
            lessons={outline}
            completedIds={completedIds}
            currentLessonId={lesson.id}
          />

          <header className="pt-2">
            <p className="text-sm text-subtle tabular">
              Lesson {index + 1} of {outline.length}
              {lesson.duration_minutes ? ` · ${minutesLabel(lesson.duration_minutes)}` : ""}
            </p>
            <h1 className="mt-1 text-3xl font-medium leading-tight tracking-[-0.02em] sm:text-4xl">{title}</h1>
          </header>

          {/* Small screens: progress and "on this page" above the lesson */}
          <div className="space-y-4 lg:hidden">
            <CourseProgress {...progress} label="Progress" />
            {toc.length > 1 && (
              <details className="rounded-xl border bg-card px-4 py-3">
                <summary className="cursor-pointer text-sm font-medium">On this page</summary>
                <div className="mt-3">
                  <TableOfContents items={toc} />
                </div>
              </details>
            )}
          </div>

          {video && <VideoEmbed {...video} />}

          <LessonContent html={contentHtml} isLesson />

          <MarkCompleteButton
            key={lesson.id}
            lessonId={lesson.id}
            initiallyComplete={completed.has(lesson.id)}
            nextHref={next ? lessonHref(course.slug, next.slug) : null}
            nextTitle={next?.title ?? null}
            courseHref={courseHref}
          />

          {!next && <CourseFinish course={course} courses={courses} />}

          <nav aria-label="Lesson navigation" className="flex flex-col gap-3 border-t pt-6 sm:flex-row sm:justify-between">
            {prev ? (
              <Button asChild variant="outline" className="h-auto justify-start whitespace-normal py-3 text-left">
                <Link href={lessonHref(course.slug, prev.slug)}>
                  <ArrowLeft aria-hidden="true" />
                  <span>
                    <span className="block text-xs text-muted-foreground">Previous</span>
                    {prev.title}
                  </span>
                </Link>
              </Button>
            ) : (
              <span />
            )}
            {next && (
              <Button asChild variant="ghost" className="h-auto justify-end whitespace-normal py-3 text-right">
                <Link href={lessonHref(course.slug, next.slug)}>
                  <span>
                    <span className="block text-xs text-muted-foreground">Up next</span>
                    {next.title}
                  </span>
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            )}
          </nav>
        </article>

        {/* Right column: progress and "on this page", like Kaggle's lesson sidebar */}
        <aside className="hidden lg:block" aria-label="Lesson details">
          <div className="sticky top-24 space-y-8">
            <CourseProgress {...progress} label="Progress" />
            <TableOfContents items={toc} />
            <Link href={courseHref} className="block text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground">
              Course overview
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
