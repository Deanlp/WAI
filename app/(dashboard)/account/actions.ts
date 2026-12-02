"use server";

import { revalidatePath } from "next/cache";
import { createClient, getUser } from "@/lib/supabase/server";
import { profileSchema, type ProfileValues } from "@/lib/validation";

export async function updateProfile(values: ProfileValues): Promise<{ ok: boolean; error?: string }> {
  const parsed = profileSchema.safeParse(values);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid name." };

  const user = await getUser();
  if (!user) return { ok: false, error: "Please log in again." };

  const supabase = await createClient();
  const { error } = await supabase.from("profiles").update({ full_name: parsed.data.fullName }).eq("id", user.id);
  if (error) return { ok: false, error: "Couldn't save your details. Please try again." };

  // Keep auth metadata in step (used in Supabase email templates).
  await supabase.auth.updateUser({ data: { full_name: parsed.data.fullName } });

  revalidatePath("/account");
  revalidatePath("/dashboard");
  return { ok: true };
}
