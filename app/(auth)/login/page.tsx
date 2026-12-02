import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthCard } from "@/components/auth/auth-card";
import { LoginForm } from "@/components/auth/login-form";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { safeRedirect } from "@/lib/auth/redirect";
import { getUser } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Log in" };

export default async function LoginPage(props: { searchParams: Promise<{ redirect?: string; error?: string }> }) {
  const searchParams = await props.searchParams;
  const redirectTo = safeRedirect(searchParams.redirect);
  if (await getUser()) redirect(redirectTo);

  return (
    <AuthCard title="Log in" description="Welcome back. Log in to continue your course.">
      {searchParams.error && (
        <Alert variant="destructive" className="mb-4" role="alert">
          <AlertDescription>That link has expired or was already used. Please log in or request a new link.</AlertDescription>
        </Alert>
      )}
      <LoginForm redirectTo={redirectTo} />
    </AuthCard>
  );
}
