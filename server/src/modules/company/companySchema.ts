import { z } from "zod";

const name = z
  .string()
  .trim()
  .min(1, "Company name is required")
  .max(80, "Company name must be less than 80 characters.");

export const registerCompanySchema = z.object({
  name,
  location: z.string().trim().min(1).max(100),
});
