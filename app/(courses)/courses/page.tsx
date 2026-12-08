import type { Metadata } from "next";
import Link from "next/link";
import { Wifi } from "lucide-react";
import { CourseCard } from "@/components/course/course-card";
import { FormatTiles } from "@/components/learn/format-tiles";
import { getCourses, getMyLearning, type CourseSummary } from "@/lib/courses/queries";
import { FREE_COURSE_SLUGS, groupCoursesByPath, type CoursePath } from "@/lib/courses/catalogue";
import { formatMeta } from "@/lib/courses/format-meta";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Learn",
  description:
    "Practical AI for South African small businesses. Two free courses, short paid courses you do at your own pace, live online training and in-person training in Cape Town.",
};

const sectionTitle = "text-2xl font-medium tracking-[-0.01em] sm:text-[28px]";

export default async function LearnPage() {
  const [courses, { enrolledIds, doneByCourse }] = await Promise.all([getCourses(), getMyLearning()]);

  const free = FREE_COURSE_SLUGS.map((slug) => courses.find((c) => c.slug === slug)).filter((c): c is CourseSummary => Boolean(c));
  const paid = courses.filter((c) => !c.is_free);
  const { groups, other } = groupCoursesByPath(paid);
  const business = groups.filter((g) => g.path.audience === "business");
  const personal = groups.filter((g) => g.path.audience === "personal");

  const grid = (list: CourseSummary[], cols = "lg:grid-cols-3") => (
    <ul className={cn("mt-6 grid gap-5 md:grid-cols-2", cols)}>
      {list.map((course) => (
        <li key={course.id}>
          <CourseCard course={course} enrolled={enrolledIds.has(course.id)} done={doneByCourse.get(course.id) ?? 0} />
        </li>
      ))}
    </ul>
  );

  const pathSection = (path: CoursePath, list: CourseSummary[]) => (
    <section key={path.id} id={path.id} className="scroll-mt-24 border-t py-10" aria-labelledby={`${path.id}-heading`}>
      <div className="flex items-start gap-4">
        <span className={cn("mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px]", path.tint)} aria-hidden="true">
          <path.icon className="h-5 w-5" strokeWidth={1.5} />
        </span>
        <div>
          <h3 id={`${path.id}-heading`} className="text-xl font-medium tracking-[-0.01em] sm:text-2xl">
            {path.title}
          </h3>
          <p className="mt-1 max-w-2xl text-muted-foreground">{path.blurb}</p>
        </div>
      </div>
      {grid(list)}
    </section>
  );

  const pathTiles = [...business, ...personal];

  return (
    <div className="container py-10 sm:py-14">
      {/* Header */}
      <header className="max-w-3xl">
        <h1 className="text-[40px] font-medium leading-[1.05] tracking-[-0.02em] sm:text-6xl">Learn</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground sm:text-xl">
          Practical AI for small businesses, on your phone. Start with a free course. Then learn at your own pace, live
          online, or in person.
        </p>
      </header>

      <h2 className="sr-only">Ways to learn</h2>
      <FormatTiles meta={formatMeta(courses)} className="mt-8" />

      {/* Free courses */}
      <section id="free" className="mt-16 scroll-mt-24" aria-labelledby="free-heading">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <div>
            <h2 id="free-heading" className={sectionTitle}>
              Start free
            </h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              Two free courses. Create a free account and they&apos;re waiting in your dashboard.
            </p>
          </div>
          <p className="inline-flex items-center gap-2 text-sm text-subtle">
            <Wifi className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" /> Text-first lessons. Videos only load if you tap play.
          </p>
        </div>
        {grid(free, "lg:grid-cols-2")}
      </section>

      {/* Own pace */}
      <section id="own-pace" className="mt-16 scroll-mt-24" aria-labelledby="own-pace-heading">
        <h2 id="own-pace-heading" className={sectionTitle}>
          Learn at your own pace
        </h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Each course fixes one problem and ends with something working on your phone. Pay once in rand, start when you
          like, and pick up where you left off.
        </p>

        {/* Path tiles, like category tiles: the problem in the customer's words, jump to its courses */}
        <nav aria-label="Course topics" className="-mx-4 mt-6 overflow-x-auto px-4 pb-2 [scrollbar-width:thin]">
          <ul className="flex gap-3 lg:grid lg:grid-cols-3 xl:grid-cols-6">
            {pathTiles.map(({ path, courses: list }) => (
              <li key={path.id} className="w-[220px] shrink-0 lg:w-auto">
                <Link
                  href={`#${path.id}`}
                  className="flex h-full flex-col rounded-xl border bg-card p-4 transition-colors hover:border-foreground/25"
                >
                  <span className="flex items-start justify-between gap-2">
                    <span className="font-medium leading-snug">{path.title}</span>
                    <span className={cn("inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg", path.tint)} aria-hidden="true">
                      <path.icon className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                  </span>
                  <span className="mt-1 flex-1 text-sm leading-snug text-muted-foreground">{path.problem}</span>
                  <span className="mt-2 text-xs text-subtle tabular">
                    {list.length} {list.length === 1 ? "course" : "courses"}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-8">
          {business.map(({ path, courses: list }) => pathSection(path, list))}
          {personal.length > 0 && (
            <>
              <p className="border-t pt-10 text-sm font-medium text-subtle">For you personally, not your business</p>
              {personal.map(({ path, courses: list }) => pathSection(path, list))}
            </>
          )}
          {other.length > 0 && (
            <section className="border-t py-10" aria-labelledby="other-heading">
              <h3 id="other-heading" className="text-xl font-medium tracking-[-0.01em] sm:text-2xl">
                More courses
              </h3>
              {grid(other)}
            </section>
          )}
        </div>
      </section>

      {/* Learn with people */}
      <section className="mt-6 rounded-xl border bg-secondary/50 p-6 sm:p-8" aria-labelledby="people-heading">
        <h2 id="people-heading" className="text-xl font-medium tracking-[-0.01em] sm:text-2xl">
          Rather learn with people?
        </h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Join a live online session from your phone, or spend a day with us in Cape Town and leave with it all set up.
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <Link href="/workshop" className="font-medium text-primary underline underline-offset-4">
            Live online training
          </Link>
          <span className="hidden text-subtle sm:inline" aria-hidden="true">
            ·
          </span>
          <Link href="/setup-day" className="font-medium text-primary underline underline-offset-4">
            In-person training
          </Link>
        </div>
      </section>
    </div>
  );
}
