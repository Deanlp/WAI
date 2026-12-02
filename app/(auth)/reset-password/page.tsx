import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard } from "@/components/auth/auth-card";
import { NewPasswordForm, ResetRequestForm } from "@/components/auth/reset-password-forms";
import { getUser } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Reset password" };

export default async function ResetPasswordPage(props: { searchParams: Promise<{ step?: string }> }) {
  const searchParams = await props.searchParams;
  const user = await getUser();

  // Arrived via the emailed recovery link (/auth/callback has created a session).
  if (searchParams.step === "update" && user) {
    return (
      <AuthCard title="Choose a new password">
        <NewPasswordForm />
      </AuthCard>
    );
  }

  return (
    <AuthCard title="Reset your password" description="Enter your email and we'll send you a link to choose a new password.">
      <ResetRequestForm />
      <p className="mt-4 text-center text-sm text-muted-foreground">
        Remembered it?{" "}
        <Link href="/login" className="font-medium text-primary underline">
          Log in
        </Link>
      </p>
    </AuthCard>
  );
}
