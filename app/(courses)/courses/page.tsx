import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CourseCard } from "@/components/course/course-card";
import { DataFriendlyNotice } from "@/components/course/data-friendly-notice";
import { getCourses, type CourseSummary } from "@/lib/courses/queries";
import { FREE_START_SLUG, groupCoursesByPath, type CoursePath } from "@/lib/courses/catalogue";
import { createClient, getUser } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Courses",
  description:
    "Short, practical AI courses for South African service businesses: catch every enquiry, get found on Google, win the job and get paid. Start free, then once-off prices in rand.",
};

export default async function CoursesPage() {
  const [courses, user] = await Promise.all([getCourses(), getUser()]);

  let enrolledIds = new Set<string>();
  if (user) {
    const supabase = await createClient();
    const { data } = await supabase.from("enrollments").select("course_id").eq("user_id", user.id).eq("status", "active");
    enrolledIds = new Set((data ?? []).map((e) => e.course_id));
  }

  const { groups, other } = groupCoursesByPath(courses);
  const business = groups.filter((g) => g.path.audience === "business");
  const personal = groups.filter((g) => g.path.audience === "personal");

  const grid = (list: CourseSummary[]) => (
    <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {list.map((course) => (
        <li key={course.id}>
          <CourseCard course={course} enrolled={enrolledIds.has(course.id)} />
        </li>
      ))}
    </ul>
  );

  const pathSection = (path: CoursePath, list: CourseSummary[]) => (
    <section key={path.id} id={path.id} className="scroll-mt-24 border-t py-12" aria-labelledby={`${path.id}-heading`}>
      <p className="text-sm text-muted-foreground">{path.problem}</p>
      <h3 id={`${path.id}-heading`} className="mt-2 text-2xl font-medium tracking-[-0.01em] sm:text-[28px]">
        {path.title}
      </h3>
      <p className="mt-2 max-w-2xl text-muted-foreground">{path.blurb}</p>
      {grid(list)}
    </section>
  );

  return (
    <div className="container py-10 sm:py-14">
      <header className="max-w-2xl">
        <h1 className="text-3xl font-medium tracking-[-0.01em] sm:text-4xl">Find the course for the problem you have today</h1>
        <p className="mt-3 text-lg text-muted-foreground">
          Every course ends with something working on your phone, not just notes. Pick the problem that&apos;s costing you
          the most and start there. Once-off prices in rand, no subscriptions.
        </p>
      </header>

      <div className="mt-8 max-w-2xl rounded-xl border bg-secondary/50 p-6">
        <p className="font-medium">Not sure where to start?</p>
        <p className="mt-1 text-muted-foreground">
          Take the free course. In under an hour you&apos;ll have a lead form that tells you the moment someone enquires,
          and you&apos;ll know which paid course you need next, if any.
        </p>
        <Button asChild className="mt-5">
          <Link href={`/courses/${FREE_START_SLUG}`}>
            Start Get 1 Lead This Week, free <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </div>

      <nav aria-label="Course paths" className="mt-8">
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {groups.map(({ path }) => (
            <li key={path.id}>
              <a href={`#${path.id}`} className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
                {path.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-8 max-w-2xl">
        <DataFriendlyNotice />
      </div>

      <h2 className="mt-14 pb-2 font-mono text-xs uppercase tracking-wider text-subtle">For your business</h2>
      {business.map(({ path, courses: list }) => pathSection(path, list))}

      {personal.length > 0 && (
        <>
          <h2 className="mt-10 pb-2 font-mono text-xs uppercase tracking-wider text-subtle">For you personally</h2>
          {personal.map(({ path, courses: list }) => pathSection(path, list))}
        </>
      )}

      {other.length > 0 && (
        <section className="border-t py-12" aria-labelledby="other-heading">
          <h3 id="other-heading" className="text-2xl font-medium tracking-[-0.01em]">
            More courses
          </h3>
          {grid(other)}
        </section>
      )}
    </div>
  );
}
