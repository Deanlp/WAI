"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, MailCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/components/ui/sonner";
import { createClient } from "@/lib/supabase/client";
import { loginSchema, magicLinkSchema, type LoginValues, type MagicLinkValues } from "@/lib/validation";
import { FormField } from "./form-field";

export function LoginForm({ redirectTo }: { redirectTo: string }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [magicSent, setMagicSent] = useState(false);

  const passwordForm = useForm<LoginValues>({ resolver: zodResolver(loginSchema) });
  const magicForm = useForm<MagicLinkValues>({ resolver: zodResolver(magicLinkSchema) });

  async function onPasswordLogin(values: LoginValues) {
    setError(null);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword(values);
    if (error) {
      setError(
        !error.status
          ? "We can't reach the server. Please check your internet connection and try again."
          : error.message === "Email not confirmed"
          ? "Please confirm your email address first – check your inbox for the link we sent."
          : "That email and password don't match. Please try again."
      );
      return;
    }
    toast.success("Welcome back!");
    router.replace(redirectTo);
    router.refresh();
  }

  async function onMagicLink(values: MagicLinkValues) {
    setError(null);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOtp({
      email: values.email,
      options: {
        shouldCreateUser: false,
        emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(redirectTo)}`,
      },
    });
    if (error) {
      setError("We couldn't send a login link to that address. Do you have an account?");
      return;
    }
    setMagicSent(true);
  }

  return (
    <div className="space-y-5">
      {error && (
        <Alert variant="destructive" role="alert">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      <Tabs defaultValue="password">
        <TabsList>
          <TabsTrigger value="password">Password</TabsTrigger>
          <TabsTrigger value="magic">Email me a link</TabsTrigger>
        </TabsList>

        <TabsContent value="password">
          <form method="post" noValidate onSubmit={passwordForm.handleSubmit(onPasswordLogin)} className="space-y-4">
            <FormField
              id="email"
              label="Email"
              type="email"
              autoComplete="email"
              inputMode="email"
              error={passwordForm.formState.errors.email?.message}
              {...passwordForm.register("email")}
            />
            <FormField
              id="password"
              label="Password"
              type="password"
              autoComplete="current-password"
              error={passwordForm.formState.errors.password?.message}
              {...passwordForm.register("password")}
            />
            <div className="text-right text-sm">
              <Link href="/reset-password" className="font-medium text-primary underline-offset-4 hover:underline">
                Forgot your password?
              </Link>
            </div>
            <Button type="submit" size="lg" className="w-full" disabled={passwordForm.formState.isSubmitting}>
              {passwordForm.formState.isSubmitting && <Loader2 className="animate-spin" aria-hidden="true" />}
              Log in
            </Button>
          </form>
        </TabsContent>

        <TabsContent value="magic">
          {magicSent ? (
            <Alert variant="success">
              <MailCheck className="h-4 w-4" aria-hidden="true" />
              <AlertDescription>Check your email for a login link. It works once and expires in an hour.</AlertDescription>
            </Alert>
          ) : (
            <form method="post" noValidate onSubmit={magicForm.handleSubmit(onMagicLink)} className="space-y-4">
              <p className="text-sm text-muted-foreground">No password needed – we&apos;ll email you a one-time login link.</p>
              <FormField
                id="magic-email"
                label="Email"
                type="email"
                autoComplete="email"
                inputMode="email"
                error={magicForm.formState.errors.email?.message}
                {...magicForm.register("email")}
              />
              <Button type="submit" size="lg" className="w-full" disabled={magicForm.formState.isSubmitting}>
                {magicForm.formState.isSubmitting && <Loader2 className="animate-spin" aria-hidden="true" />}
                Send login link
              </Button>
            </form>
          )}
        </TabsContent>
      </Tabs>
      <p className="text-center text-sm text-muted-foreground">
        New here?{" "}
        <Link href={`/signup?redirect=${encodeURIComponent(redirectTo)}`} className="font-medium text-primary underline">
          Create a free account
        </Link>
      </p>
    </div>
  );
}
