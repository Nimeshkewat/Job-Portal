import { z } from "zod";
import { UserRole } from "../../generated/prisma/enums.js";

export const registerSchema = z.object({
  fullname: z
    .string()
    .trim()
    .min(1, "Fullname cannot be empty")
    .max(50, "Fullname must be less than 50 characters."),

  email: z.email("Invalid email address").trim().toLowerCase(),
  password: z.string().min(8, "Password must be at least 8 characters."),
  phoneNumber: z.string().trim().min(10, "Phone number is required."),
  role: z.enum([UserRole.student, UserRole.recruiter], {
    error: "Role must be either student or recruiter",
  }),
});
