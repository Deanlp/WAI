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

/** SA mobile/WhatsApp number → +27XXXXXXXXX. Accepts 082 123 4567, +27 82 123 4567, 27821234567. */
export function normaliseSaPhone(raw: string) {
  const digits = raw.replace(/[^0-9]/g, "");
  if (/^0[0-9]{9}$/.test(digits)) return `+27${digits.slice(1)}`;
  if (/^27[0-9]{9}$/.test(digits)) return `+${digits}`;
  return null;
}

export const eventRegistrationSchema = z.object({
  eventType: z.enum(["workshop", "setup_day"]),
  eventStart: z.string().max(40).optional().or(z.literal("")),
  fullName: fullNameSchema,
  email: emailSchema,
  whatsapp: z
    .string()
    .trim()
    .refine((v) => normaliseSaPhone(v) !== null, "Please enter a South African number, e.g. 082 123 4567."),
  businessName: z.string().trim().max(120, "That's too long.").optional().or(z.literal("")),
  businessType: z.string().trim().min(2, "What kind of business is it?").max(120, "That's too long."),
  area: z.string().trim().max(120, "That's too long.").optional().or(z.literal("")),
  privacyAck: z.literal(true, { errorMap: () => ({ message: "Please confirm you've read how we use your details." }) }),
  marketingOptIn: z.boolean().optional(),
  /** Honeypot – real people leave it empty. */
  website: z.string().max(0).optional().or(z.literal("")),
});

export type EventRegistrationValues = z.infer<typeof eventRegistrationSchema>;

/** Keep in step with STUDIO_NEEDS / HEARD_FROM in lib/studio.ts and the checks in the studio_enquiries migration. */
export const STUDIO_NEED_VALUES = ["website", "automation", "software", "marketing", "not_sure"] as const;
export const HEARD_FROM_VALUES = ["free_course", "paid_course", "workshop", "setup_day", "google", "referral", "other"] as const;

export const studioEnquirySchema = z.object({
  fullName: fullNameSchema,
  email: emailSchema,
  whatsapp: z
    .string()
    .trim()
    .refine((v) => normaliseSaPhone(v) !== null, "Please enter a South African number, e.g. 082 123 4567."),
  businessName: z.string().trim().max(120, "That's too long.").optional().or(z.literal("")),
  needs: z.array(z.enum(STUDIO_NEED_VALUES)).min(1, "Tick at least one, or \"Not sure yet\"."),
  message: z.string().trim().max(1000, "Please keep it under 1000 characters.").optional().or(z.literal("")),
  heardFrom: z.enum(HEARD_FROM_VALUES, { errorMap: () => ({ message: "Please choose one." }) }),
  /** Honeypot – real people leave it empty. */
  website: z.string().max(0).optional().or(z.literal("")),
});

export type StudioEnquiryValues = z.infer<typeof studioEnquirySchema>;

export type LoginValues = z.infer<typeof loginSchema>;
export type MagicLinkValues = z.infer<typeof magicLinkSchema>;
export type SignupValues = z.infer<typeof signupSchema>;
export type ResetRequestValues = z.infer<typeof resetRequestSchema>;
export type NewPasswordValues = z.infer<typeof newPasswordSchema>;
export type ProfileValues = z.infer<typeof profileSchema>;
