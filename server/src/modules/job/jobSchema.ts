import { z } from "zod";

export const postJobSchema = z.object({
  title: z.string().trim().min(1, "Job title is required").max(120),
  description: z.string().trim().min(1, "Job description is required").max(5000),
  requirements: z.array(z.string().trim().min(1)).max(50).default([]),
  salary: z.number().int().positive("Salary must be a positive integer"),
  experience: z
    .number()
    .int("Experience must be a whole number")
    .nonnegative("Experience cannot be negative"),
  location: z.string().trim().min(1, "Location is required").max(100),
  jobType: z.string().trim().min(1, "Job type is required").max(50),
  position: z.string().trim().min(1, "Position is required").max(100),
});
