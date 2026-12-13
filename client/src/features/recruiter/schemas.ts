import { z } from "zod";

export const companySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Enter your company name.")
    .max(80, "Company name must be 80 characters or fewer."),
  location: z
    .string()
    .trim()
    .min(1, "Enter your company location.")
    .max(100, "Location must be 100 characters or fewer."),
  website: z.string().trim().max(50, "Website must be 50 characters or fewer."),
  description: z
    .string()
    .trim()
    .max(500, "Description must be 500 characters or fewer."),
});

export const jobSchema = z.object({
  title: z.string().trim().min(1, "Enter a job title.").max(120),
  description: z
    .string()
    .trim()
    .min(1, "Enter a job description.")
    .max(5000, "Description must be 5000 characters or fewer."),
  requirements: z
    .string()
    .max(2500, "Requirements must be 2500 characters or fewer."),
  salary: z
    .string()
    .trim()
    .regex(/^[1-9]\d*$/, "Enter a positive whole-number annual salary.")
    .transform(Number),
  experience: z
    .string()
    .trim()
    .regex(/^\d+$/, "Enter experience as a whole number.")
    .transform(Number),
  location: z.string().trim().min(1, "Enter a job location.").max(100),
  jobType: z.string().trim().min(1, "Enter an employment type.").max(50),
  position: z.string().trim().min(1, "Enter a position level.").max(100),
});

export type CompanyFormValues = z.infer<typeof companySchema>;
export type JobFormInput = z.input<typeof jobSchema>;
export type JobFormValues = z.output<typeof jobSchema>;
