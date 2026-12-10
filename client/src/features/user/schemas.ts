import { z } from "zod";
import { passwordSchema } from "../auth/schemas";

export const profileSchema = z.object({
  fullname: z
    .string()
    .trim()
    .min(1, "Enter your full name.")
    .max(50, "Name must be 50 characters or fewer."),
  phoneNumber: z
    .string()
    .trim()
    .regex(/^\+?[1-9]\d{9,14}$/, "Enter a valid phone number."),
  bio: z.string(),
  skills: z.string(),
});

export const deactivateSchema = z.object({
  password: passwordSchema,
});

export const changePasswordSchema = z
  .object({
    oldPassword: passwordSchema,
    newPassword: passwordSchema,
    confirmPassword: passwordSchema,
  })
  .refine((values) => values.newPassword === values.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match.",
  })
  .refine((values) => values.oldPassword !== values.newPassword, {
    path: ["newPassword"],
    message: "New password must be different from your current password.",
  });

export type ProfileFormValues = z.infer<typeof profileSchema>;
export type ChangePasswordFormValues = z.infer<typeof changePasswordSchema>;
export type DeactivateAccountFormValues = z.infer<typeof deactivateSchema>;
