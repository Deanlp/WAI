import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, Download } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { CourseProgress } from "@/components/course/course-progress";
import { getCourses, lessonHref } from "@/lib/courses/queries";
import { getMyKits } from "@/lib/kits-queries";
import { createClient, getUser } from "@/lib/supabase/server";
import { formatZAR, percent } from "@/lib/utils";

export const metadata: Metadata = { title: "Dashboard", robots: { index: false } };

export default async function DashboardPage() {
  const user = await getUser();
  if (!user) redirect("/login?redirect=/dashboard");

  const supabase = await createClient();
  const [courses, { data: enrollments }, { data: progressRows }, { data: outlines }, myKits] = await Promise.all([
    getCourses(),
    supabase.from("enrollments").select("course_id").eq("user_id", user.id).eq("status", "active"),
    supabase.from("user_progress").select("lesson_id, course_id").eq("user_id", user.id),
    supabase.from("lesson_outlines").select("id, course_id, slug, order").order("order"),
    getMyKits(),
  ]);

  const enrolled = new Set((enrollments ?? []).map((e) => e.course_id));
  const completed = new Set((progressRows ?? []).map((p) => p.lesson_id));

  // The free course is always available to logged-in users.
  const myCourses = courses.filter((c) => c.is_free || enrolled.has(c.id));
  const otherCourses = courses.filter((c) => !c.is_free && !enrolled.has(c.id));


  return (
    <div className="container py-8 sm:py-12">
      <h1 className="text-3xl font-medium tracking-[-0.01em]">Your courses</h1>
      <p className="mt-2 text-muted-foreground">Pick up where you left off. Your progress is saved after every lesson.</p>

      <section aria-labelledby="my-courses" className="mt-8">
        <h2 id="my-courses" className="text-xl font-semibold">
          My courses
        </h2>
        <ul className="mt-4 grid gap-6 md:grid-cols-2">
          {myCourses.map((course) => {
            const lessons = (outlines ?? []).filter((l) => l.course_id === course.id);
            const done = lessons.filter((l) => completed.has(l.id)).length;
            const pct = percent(done, lessons.length);
            const next = lessons.find((l) => !completed.has(l.id)) ?? lessons[0];
            const started = done > 0;
            return (
              <li key={course.id}>
                <Card className="flex h-full flex-col">
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      {course.is_free ? <Badge variant="free">Free</Badge> : <Badge variant="success">Enrolled</Badge>}
                      {pct === 100 && <Badge variant="outline">Completed</Badge>}
                    </div>
                    <CardTitle className="pt-1 text-xl">
                      <Link href={`/courses/${course.slug}`} className="hover:underline">
                        {course.title}
                      </Link>
                    </CardTitle>
                    <CardDescription>{course.subtitle}</CardDescription>
                  </CardHeader>
                  <CardContent className="mt-auto">
                    <CourseProgress done={done} total={lessons.length} percent={pct} label="Progress" />
                  </CardContent>
                  <CardFooter>
                    {next && (
                      <Button asChild className="w-full sm:w-auto" variant={started ? "success" : "default"}>
                        <Link href={lessonHref(course.slug, next.slug)}>
                          {pct === 100 ? "Review course" : started ? "Continue" : "Start course"} <ArrowRight aria-hidden="true" />
                        </Link>
                      </Button>
                    )}
                  </CardFooter>
                </Card>
              </li>
            );
          })}
        </ul>
      </section>

      {myKits.length > 0 && (
        <section id="my-kits" aria-labelledby="my-kits-h" className="mt-12 scroll-mt-24">
          <h2 id="my-kits-h" className="text-xl font-semibold">
            My kits
          </h2>
          <ul className="mt-4 grid gap-4 md:grid-cols-2">
            {myKits.map((kit) => (
              <li key={kit.slug}>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">{kit.title}</CardTitle>
                    <CardDescription>Bought {new Date(kit.purchasedAt).toLocaleDateString("en-ZA", { dateStyle: "medium" })}</CardDescription>
                  </CardHeader>
                  <CardFooter className="flex flex-wrap gap-2">
                    <Button asChild>
                      <a href={`/api/kits/${kit.slug}/download`}>
                        <Download aria-hidden="true" /> Download
                      </a>
                    </Button>
                    <Button asChild variant="outline">
                      <Link href={`/kits/${kit.slug}`}>What&apos;s inside</Link>
                    </Button>
                  </CardFooter>
                </Card>
              </li>
            ))}
          </ul>
        </section>
      )}

      {otherCourses.length > 0 && (
        <section aria-labelledby="more-courses" className="mt-12">
          <h2 id="more-courses" className="text-xl font-semibold">
            Take it further
          </h2>
          <ul className="mt-4 grid gap-4 md:grid-cols-2">
            {otherCourses.map((course) => (
              <li key={course.id}>
                <Card>
                  <CardHeader>
                    <CardTitle>{course.title}</CardTitle>
                    <CardDescription>{course.description}</CardDescription>
                  </CardHeader>
                  <CardFooter className="flex flex-wrap gap-2">
                    <Button asChild>
                      <Link href={`/checkout/${course.slug}`}>Buy for {formatZAR(course.price_zar)}</Link>
                    </Button>
                    <Button asChild variant="outline">
                      <Link href={`/courses/${course.slug}`}>View course</Link>
                    </Button>
                  </CardFooter>
                </Card>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
