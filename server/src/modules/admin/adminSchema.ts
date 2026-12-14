import { z } from "zod";

const queryBoolean = z.enum(["true", "false"]).transform((value) => value === "true");

export const userListQuerySchema = z.object({
  page: z.coerce.number().int().positive().optional(),
  limit: z.coerce.number().int().positive().optional(),
  search: z.string().trim().max(100).optional(),
  role: z.enum(["student", "recruiter", "admin"]).optional(),
  isBlocked: queryBoolean.optional(),
  isVerified: queryBoolean.optional(),
  isDeactivated: queryBoolean.optional(),
});

export const companyListQuerySchema = z.object({
  page: z.coerce.number().int().positive().optional(),
  limit: z.coerce.number().int().positive().optional(),
  search: z.string().trim().max(100).optional(),
  approvalStatus: z.enum(["pending", "approved", "rejected"]).optional(),
});

export const jobListQuerySchema = z.object({
  page: z.coerce.number().int().positive().optional(),
  limit: z.coerce.number().int().positive().optional(),
  search: z.string().trim().max(100).optional(),
  companyId: z.string().trim().min(1).optional(),
});
