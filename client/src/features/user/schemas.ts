import { z } from "zod";

export const profileSchema = z.object({
  fullname: z
    .string()
    .trim()
    .min(1, "Enter your full name.")
    .max(50, "Name must be 50 characters or fewer."),
  phoneNumber: z
    .string()
    .trim()
    .regex(
      /^\+?[1-9]\d{9,14}$/,
      "Enter a valid phone number.",
    ),
  bio: z.string(),
  skills: z.string(),
});

export type ProfileFormValues = z.infer<typeof profileSchema>;
