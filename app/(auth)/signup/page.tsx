import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthCard } from "@/components/auth/auth-card";
import { SignupForm } from "@/components/auth/signup-form";
import { safeRedirect } from "@/lib/auth/redirect";
import { getUser } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Sign up free" };

export default async function SignupPage(props: { searchParams: Promise<{ redirect?: string }> }) {
  const searchParams = await props.searchParams;
  const redirectTo = safeRedirect(searchParams.redirect, "/courses/get-1-lead-this-week/lessons/pick-the-lead-you-can-actually-get");
  if (await getUser()) redirect(redirectTo);

  return (
    <AuthCard title="Create your free account" description="Start Get 1 Lead This Week for free and save your progress as you go.">
      <SignupForm redirectTo={redirectTo} />
    </AuthCard>
  );
}
