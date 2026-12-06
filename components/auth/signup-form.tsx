"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, MailCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { toast } from "@/components/ui/sonner";
import { createClient } from "@/lib/supabase/client";
import { signupSchema, type SignupValues } from "@/lib/validation";
import { FormField } from "./form-field";

export function SignupForm({ redirectTo }: { redirectTo: string }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [checkEmail, setCheckEmail] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupValues>({ resolver: zodResolver(signupSchema) });

  async function onSubmit(values: SignupValues) {
    setError(null);
    const supabase = createClient();
    const { data, error } = await supabase.auth.signUp({
      email: values.email,
      password: values.password,
      options: {
        data: { full_name: values.fullName },
        emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(redirectTo)}`,
      },
    });
    if (error) {
      setError(error.message.includes("registered") ? "There's already an account with that email. Try logging in." : error.message);
      return;
    }
    if (data.session) {
      // Email confirmation disabled in Supabase → logged in immediately.
      toast.success("Your account is ready. Let's get you your first lead.");
      router.replace(redirectTo);
      router.refresh();
    } else {
      setCheckEmail(values.email);
    }
  }

  if (checkEmail) {
    return (
      <Alert variant="success">
        <MailCheck className="h-4 w-4" aria-hidden="true" />
        <AlertTitle>Check your email</AlertTitle>
        <AlertDescription>
          We sent a confirmation link to <strong>{checkEmail}</strong>. Tap it to activate your account – you&apos;ll go
          straight to your course. Can&apos;t find it? Check spam or promotions.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <form method="post" noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {error && (
        <Alert variant="destructive" role="alert">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      <FormField id="fullName" label="Your name" autoComplete="name" error={errors.fullName?.message} {...register("fullName")} />
      <FormField
        id="email"
        label="Email"
        type="email"
        autoComplete="email"
        inputMode="email"
        error={errors.email?.message}
        {...register("email")}
      />
      <FormField
        id="password"
        label="Password"
        type="password"
        autoComplete="new-password"
        hint="At least 8 characters."
        error={errors.password?.message}
        {...register("password")}
      />

      <div className="space-y-1.5">
        <div className="flex items-start gap-3">
          <input
            id="consent"
            type="checkbox"
            className="mt-1 h-5 w-5 shrink-0 rounded border-input accent-[#0b63bf]"
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            {...register("consent")}
          />
          <label htmlFor="consent" className="text-sm text-muted-foreground">
            I agree to the{" "}
            <Link href="/terms" className="font-medium text-primary underline" target="_blank">
              Terms
            </Link>{" "}
            and{" "}
            <Link href="/privacy-policy" className="font-medium text-primary underline" target="_blank">
              Privacy Policy
            </Link>
            . We only collect your name and email to run your account and courses, and we never sell or share your details
            (POPIA).
          </label>
        </div>
        {errors.consent && (
          <p id="consent-error" className="text-sm font-medium text-destructive" role="alert">
            {errors.consent.message}
          </p>
        )}
      </div>

      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting && <Loader2 className="animate-spin" aria-hidden="true" />}
        Create free account
      </Button>
      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href={`/login?redirect=${encodeURIComponent(redirectTo)}`} className="font-medium text-primary underline">
          Log in
        </Link>
      </p>
    </form>
  );
}
