import { z } from "zod";

const emailSchema = z.email("Enter a valid email address").trim().toLowerCase();
export const passwordSchema = z.string().min(8, "Use at least 8 characters.");

export const loginSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});

export const registerSchema = z.object({
  fullname: z
    .string()
    .trim()
    .min(2, "Enter your full name.")
    .max(50, "Name must be 50 characters or fewer."),
  email: emailSchema,
  phoneNumber: z
    .string()
    .trim()
    .regex(
      /^\+?[1-9]\d{9,14}$/,
      "Enter a valid phone number, including country code if needed.",
    ),
  password: passwordSchema,
  role: z.enum(["student", "recruiter"]),
});

export const verificationSchema = z.object({
  email: emailSchema,
  otp: z.string().regex(/^\d{6}$/, "Enter the 6-digit code from your email."),
});

export const forgotPasswordSchema = z.object({ email: emailSchema });

export const resetPasswordSchema = z
  .object({
    newPassword: passwordSchema,
    confirmPassword: passwordSchema,
  })
  .refine((values) => values.newPassword === values.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match.",
  });

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;
export type VerificationFormValues = z.infer<typeof verificationSchema>;
export type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>;
