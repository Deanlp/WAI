"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient, getUser } from "@/lib/supabase/server";

const markCompleteSchema = z.object({ lessonId: z.string().uuid() });

export type MarkCompleteResult = { ok: true; alreadyComplete: boolean } | { ok: false; error: string };

/**
 * Mark a lesson complete for the current user. Idempotent: the unique
 * (user_id, lesson_id) constraint + ON CONFLICT DO NOTHING means repeat
 * clicks never create duplicates. RLS re-checks course access on insert.
 */
export async function markLessonComplete(input: { lessonId: string }): Promise<MarkCompleteResult> {
  const parsed = markCompleteSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Invalid lesson." };

  const user = await getUser();
  if (!user) return { ok: false, error: "Please log in to track your progress." };

  const supabase = await createClient();

  // Reading the lesson through RLS proves the user has access to it.
  const { data: lesson } = await supabase
    .from("lessons")
    .select("id, course_id, courses(slug)")
    .eq("id", parsed.data.lessonId)
    .maybeSingle();
  if (!lesson) return { ok: false, error: "You don't have access to this lesson." };

  const { data: existing } = await supabase
    .from("user_progress")
    .select("id")
    .eq("user_id", user.id)
    .eq("lesson_id", lesson.id)
    .maybeSingle();

  if (!existing) {
    const { error } = await supabase
      .from("user_progress")
      .upsert(
        { user_id: user.id, course_id: lesson.course_id, lesson_id: lesson.id, completed_at: new Date().toISOString() },
        { onConflict: "user_id,lesson_id", ignoreDuplicates: true }
      );
    if (error) return { ok: false, error: "Couldn't save your progress. Please try again." };
  }

  const courseSlug = (lesson.courses as { slug: string } | null)?.slug;
  if (courseSlug) revalidatePath(`/courses/${courseSlug}`, "layout");
  revalidatePath("/dashboard");

  return { ok: true, alreadyComplete: Boolean(existing) };
}
