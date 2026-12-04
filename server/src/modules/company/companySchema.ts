import { z } from "zod";

const name = z
  .string()
  .trim()
  .min(1, "Company name is required")
  .max(80, "Company name must be less than 80 characters.");

const location = z.string().trim().min(1).max(100);

export const registerCompanySchema = z.object({
  name,
  location,
});

export const updateCompanySchema = z.object({
  name,
  location,
  website: z.string().trim().max(50).optional(),
  description: z
    .string()
    .trim()
    .max(500, "Description must be less than 500 characters.")
    .optional(),
});
