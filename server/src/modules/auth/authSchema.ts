import { z } from "zod";
import { UserRole } from "../../generated/prisma/enums.js";

export const email = z.email("Invalid email address").trim().toLowerCase();
export const password = z.string().min(8, "Password must be at least 8 characters.");

export const registerSchema = z.object({
  fullname: z
    .string()
    .trim()
    .min(1, "Fullname cannot be empty")
    .max(50, "Fullname must be less than 50 characters."),

  email,
  password,
  phoneNumber: z
    .string()
    .trim()
    .min(10, "Phone is required.")
    .regex(/^\+?[1-9]\d{9,14}$/, "Invalid phone number"),
  role: z.enum([UserRole.student, UserRole.recruiter], {
    error: "Role must be either student or recruiter",
  }),
});

export const loginSchema = z.object({
  email,
  password,
});

export const verifyEmailSchema = z.object({
  email,
  otp: z.string().regex(/^\d{6}$/, "OTP must contain exactly 6 digits."),
});

export const resendOtpSchema = z.object({
  email,
});

export const forgotPasswordSchema = z.object({
  email,
});

export const resetPasswordSchema = z
  .object({
    rawResetToken: z.string().regex(/^[a-f0-9]{64}$/i, "Invalid reset token."),
    newPassword: password,
    confirmPassword: password,
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    path: ["confirmPassword"],
    error: "Passwords do not match.",
  });
