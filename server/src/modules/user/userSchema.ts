import { z } from "zod";

const skills = z.preprocess(
  (value: unknown) => {
    if (typeof value !== "string") return value;
    try {
      return JSON.parse(value);
    } catch {
      return value;
    }
  },
  z.array(z.string().trim()).transform((items) => items.filter(Boolean)),
);

export const updateProfileSchema = z
  .object({
    fullname: z
      .string()
      .trim()
      .min(1, "Fullname cannot be empty.")
      .max(50, "Fullname must be less than 50 characters.")
      .optional(),
    phoneNumber: z
      .string()
      .trim()
      .regex(/^\+?[1-9]\d{9,14}$/, "Invalid phone number.")
      .optional(),
    bio: z
      .string()
      .trim()
      .transform((value) => value || null)
      .optional(),
    skills: skills.optional(),
  })
  .strict();
