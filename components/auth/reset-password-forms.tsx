"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, MailCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { toast } from "@/components/ui/sonner";
import { createClient } from "@/lib/supabase/client";
import { newPasswordSchema, resetRequestSchema, type NewPasswordValues, type ResetRequestValues } from "@/lib/validation";
import { FormField } from "./form-field";

/** Step 1: request a reset email. */
export function ResetRequestForm() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetRequestValues>({ resolver: zodResolver(resetRequestSchema) });

  async function onSubmit({ email }: ResetRequestValues) {
    const supabase = createClient();
    await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent("/reset-password?step=update")}`,
    });
    // Always show the same message so we don't reveal which emails have accounts.
    setSent(true);
  }

  if (sent) {
    return (
      <Alert variant="success">
        <MailCheck className="h-4 w-4" aria-hidden="true" />
        <AlertDescription>If there&apos;s an account for that email, a reset link is on its way. Check your inbox (and spam).</AlertDescription>
      </Alert>
    );
  }

  return (
    <form method="post" noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <FormField id="email" label="Email" type="email" autoComplete="email" inputMode="email" error={errors.email?.message} {...register("email")} />
      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting && <Loader2 className="animate-spin" aria-hidden="true" />}
        Send reset link
      </Button>
    </form>
  );
}

/** Step 2: user arrived from the email link (now has a recovery session) – set a new password. */
export function NewPasswordForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<NewPasswordValues>({ resolver: zodResolver(newPasswordSchema) });

  async function onSubmit({ password }: NewPasswordValues) {
    setError(null);
    const supabase = createClient();
    const { error } = await supabase.auth.updateUser({ password });
    if (error) {
      setError(error.message.includes("different") ? "Please choose a password you haven't used before." : "Couldn't update your password. The link may have expired – request a new one.");
      return;
    }
    toast.success("Password updated.");
    router.replace("/dashboard");
    router.refresh();
  }

  return (
    <form method="post" noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {error && (
        <Alert variant="destructive" role="alert">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      <FormField id="password" label="New password" type="password" autoComplete="new-password" hint="At least 8 characters." error={errors.password?.message} {...register("password")} />
      <FormField id="confirm" label="Confirm new password" type="password" autoComplete="new-password" error={errors.confirm?.message} {...register("confirm")} />
      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting && <Loader2 className="animate-spin" aria-hidden="true" />}
        Save new password
      </Button>
    </form>
  );
}
