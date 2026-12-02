"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/sonner";
import { updateProfile } from "@/app/(dashboard)/account/actions";
import { profileSchema, type ProfileValues } from "@/lib/validation";
import { FormField } from "./form-field";

export function ProfileForm({ fullName, email }: { fullName: string; email: string }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isDirty },
    reset,
  } = useForm<ProfileValues>({ resolver: zodResolver(profileSchema), defaultValues: { fullName } });

  async function onSubmit(values: ProfileValues) {
    const result = await updateProfile(values);
    if (result.ok) {
      toast.success("Details saved.");
      reset(values);
    } else {
      toast.error(result.error ?? "Something went wrong.");
    }
  }

  return (
    <form method="post" noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <FormField id="fullName" label="Name" autoComplete="name" error={errors.fullName?.message} {...register("fullName")} />
      <div className="space-y-1.5">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" value={email} readOnly disabled aria-describedby="email-hint" />
        <p id="email-hint" className="text-xs text-muted-foreground">
          Need to change your email? Contact us and we&apos;ll update it for you.
        </p>
      </div>
      <Button type="submit" disabled={isSubmitting || !isDirty}>
        {isSubmitting && <Loader2 className="animate-spin" aria-hidden="true" />}
        Save changes
      </Button>
    </form>
  );
}
