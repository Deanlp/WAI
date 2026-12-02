import { z } from "zod";

export const emailSchema = z.string().trim().toLowerCase().email("Please enter a valid email address.");
export const passwordSchema = z
  .string()
  .min(8, "Use at least 8 characters.")
  .max(72, "Use 72 characters or fewer.");
export const fullNameSchema = z.string().trim().min(2, "Please enter your name.").max(100, "That name is too long.");

export const loginSchema = z.object({ email: emailSchema, password: z.string().min(1, "Please enter your password.") });
export const magicLinkSchema = z.object({ email: emailSchema });
export const signupSchema = z.object({
  fullName: fullNameSchema,
  email: emailSchema,
  password: passwordSchema,
  consent: z.literal(true, { errorMap: () => ({ message: "Please accept the Terms and Privacy Policy to continue." }) }),
});
export const resetRequestSchema = z.object({ email: emailSchema });
export const newPasswordSchema = z
  .object({ password: passwordSchema, confirm: z.string() })
  .refine((v) => v.password === v.confirm, { message: "Passwords don't match.", path: ["confirm"] });
export const profileSchema = z.object({ fullName: fullNameSchema });

export type LoginValues = z.infer<typeof loginSchema>;
export type MagicLinkValues = z.infer<typeof magicLinkSchema>;
export type SignupValues = z.infer<typeof signupSchema>;
export type ResetRequestValues = z.infer<typeof resetRequestSchema>;
export type NewPasswordValues = z.infer<typeof newPasswordSchema>;
export type ProfileValues = z.infer<typeof profileSchema>;
