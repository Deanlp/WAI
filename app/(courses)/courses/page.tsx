import type { Metadata } from "next";
import { CourseCard } from "@/components/course/course-card";
import { DataFriendlyNotice } from "@/components/course/data-friendly-notice";
import { getCourses } from "@/lib/courses/queries";
import { createClient, getUser } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Courses",
  description: "Practical AI and automation courses for South African small businesses. Start free, then level up from R699.",
};

export default async function CoursesPage() {
  const [courses, user] = await Promise.all([getCourses(), getUser()]);

  let enrolledIds = new Set<string>();
  if (user) {
    const supabase = await createClient();
    const { data } = await supabase.from("enrollments").select("course_id").eq("user_id", user.id).eq("status", "active");
    enrolledIds = new Set((data ?? []).map((e) => e.course_id));
  }

  return (
    <div className="container py-10 sm:py-14">
      <header className="max-w-2xl">
        <h1 className="text-3xl font-medium tracking-[-0.01em] sm:text-4xl">Courses</h1>
        <p className="mt-3 text-lg text-muted-foreground">
          Start with the free course and get your first lead this week. When you&apos;re ready, build a full lead system or
          automate the busywork. Once-off prices in rand – no subscriptions.
        </p>
      </header>
      <div className="mt-6 max-w-2xl">
        <DataFriendlyNotice />
      </div>
      <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <li key={course.id}>
            <CourseCard course={course} enrolled={enrolledIds.has(course.id)} />
          </li>
        ))}
      </ul>
    </div>
  );
}
