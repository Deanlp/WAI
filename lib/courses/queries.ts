import "server-only";
import { cache } from "react";
import { createClient, getUser } from "@/lib/supabase/server";
import type { CourseRow, LessonOutlineRow } from "@/lib/supabase/types";
import { percent } from "@/lib/utils";

export type CourseSummary = Pick<
  CourseRow,
  "id" | "slug" | "title" | "subtitle" | "description" | "price_zar" | "is_free" | "order" | "duration_label" | "outcome"
> & { lesson_count: number };

const COURSE_COLUMNS = "id, slug, title, subtitle, description, price_zar, is_free, order, duration_label, outcome";

/** All courses (public), ordered, with lesson counts. */
export const getCourses = cache(async (): Promise<CourseSummary[]> => {
  const supabase = await createClient();
  const [{ data: courses, error }, { data: outlines }] = await Promise.all([
    supabase.from("courses").select(COURSE_COLUMNS).order("order"),
    supabase.from("lesson_outlines").select("course_id"),
  ]);
  if (error) {
    console.error("[getCourses]", error);
    throw new Error(`Could not load courses: ${error.message}`);
  }
  const counts = new Map<string, number>();
  (outlines ?? []).forEach((o) => counts.set(o.course_id, (counts.get(o.course_id) ?? 0) + 1));
  return (courses ?? []).map((c) => ({ ...c, lesson_count: counts.get(c.id) ?? 0 }));
});

export const getCourseBySlug = cache(async (slug: string) => {
  const supabase = await createClient();
  const { data, error } = await supabase.from("courses").select("*").eq("slug", slug).maybeSingle();
  if (error) {
    console.error("[getCourseBySlug]", error);
    throw new Error(`Could not load course: ${error.message}`);
  }
  return data;
});

/** Public lesson outline (no content) for a course, ordered. */
export const getLessonOutline = cache(async (courseId: string): Promise<LessonOutlineRow[]> => {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("lesson_outlines")
    .select("*")
    .eq("course_id", courseId)
    .order("order");
  if (error) throw new Error(`Could not load lessons: ${error.message}`);
  return data ?? [];
});

/** IDs of lessons the current user has completed in a course. */
export const getCompletedLessonIds = cache(async (courseId: string) => {
  const user = await getUser();
  if (!user) return new Set<string>();
  const supabase = await createClient();
  const { data } = await supabase
    .from("user_progress")
    .select("lesson_id")
    .eq("user_id", user.id)
    .eq("course_id", courseId);
  return new Set((data ?? []).map((r) => r.lesson_id));
});

/**
 * Can the current user open this course's lessons?
 * Free course → any logged-in user. Paid course → active enrollment.
 */
export const hasCourseAccess = cache(async (course: Pick<CourseRow, "id" | "is_free">) => {
  const user = await getUser();
  if (!user) return false;
  if (course.is_free) return true;
  const supabase = await createClient();
  const { data } = await supabase
    .from("enrollments")
    .select("id")
    .eq("user_id", user.id)
    .eq("course_id", course.id)
    .eq("status", "active")
    .maybeSingle();
  return Boolean(data);
});

export function courseProgress(outline: LessonOutlineRow[], completed: Set<string>) {
  const done = outline.filter((l) => completed.has(l.id)).length;
  const nextLesson = outline.find((l) => !completed.has(l.id)) ?? outline[0] ?? null;
  return { done, total: outline.length, percent: percent(done, outline.length), nextLesson };
}

export function lessonHref(courseSlug: string, lessonSlug: string) {
  return `/courses/${courseSlug}/lessons/${lessonSlug}`;
}

/**
 * The current user's enrolments and lessons done per course, for catalogue
 * cards and the dashboard. Empty for logged-out visitors.
 */
export const getMyLearning = cache(async () => {
  const user = await getUser();
  const enrolledIds = new Set<string>();
  const doneByCourse = new Map<string, number>();
  if (!user) return { user, enrolledIds, doneByCourse };
  const supabase = await createClient();
  const [{ data: enrollments }, { data: progress }] = await Promise.all([
    supabase.from("enrollments").select("course_id").eq("user_id", user.id).eq("status", "active"),
    supabase.from("user_progress").select("course_id").eq("user_id", user.id),
  ]);
  (enrollments ?? []).forEach((e) => enrolledIds.add(e.course_id));
  (progress ?? []).forEach((p) => doneByCourse.set(p.course_id, (doneByCourse.get(p.course_id) ?? 0) + 1));
  return { user, enrolledIds, doneByCourse };
});
