import { Request, Response } from "express";
import { Prisma } from "../../generated/prisma/client.js";
import { prisma } from "../../lib/prisma.js";
import { ApiError } from "../../utils/api-error.js";
import { paginate } from "../../utils/paginate.js";
import { jobListQuerySchema } from "./adminSchema.js";

export const listJobs = async (req: Request, res: Response) => {
  const parsedQuery = jobListQuerySchema.safeParse(req.query);
  if (!parsedQuery.success) {
    throw new ApiError(400, "Invalid job list filters.");
  }

  const { page, limit, search, companyId } = parsedQuery.data;
  const where: Prisma.JobWhereInput = {
    ...(companyId && { companyId }),
    ...(search && {
      OR: [
        { title: { contains: search, mode: "insensitive" } },
        { location: { contains: search, mode: "insensitive" } },
        { company: { is: { name: { contains: search, mode: "insensitive" } } } },
      ],
    }),
  };

  const { data: jobs, pagination } = await paginate({
    page,
    limit,
    findMany: ({ skip, take }) =>
      prisma.job.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          title: true,
          location: true,
          jobType: true,
          salary: true,
          createdAt: true,
          company: { select: { id: true, name: true, approvalStatus: true } },
          _count: { select: { applications: true } },
        },
      }),
    count: () => prisma.job.count({ where }),
  });

  res.status(200).json({ success: true, jobs, pagination });
};

export const jobDetails = async (req: Request, res: Response) => {
  const { id } = req.params;
  if (typeof id !== "string") throw new ApiError(400, "Invalid job id.");

  const job = await prisma.job.findUnique({
    where: { id },
    select: {
      id: true,
      title: true,
      description: true,
      requirements: true,
      salary: true,
      experience: true,
      location: true,
      jobType: true,
      position: true,
      createdAt: true,
      updatedAt: true,
      company: { select: { id: true, name: true, approvalStatus: true } },
      _count: { select: { applications: true } },
    },
  });
  if (!job) throw new ApiError(404, "Job Not Found.");

  res.status(200).json({ success: true, job });
};

export const deleteJob = async (req: Request, res: Response) => {
  const { id } = req.params;
  if (typeof id !== "string") throw new ApiError(400, "Invalid job id.");

  const job = await prisma.job.findUnique({
    where: { id },
    select: { id: true, title: true },
  });
  if (!job) throw new ApiError(404, "Job Not Found.");

  await prisma.job.delete({ where: { id: job.id } });
  res.status(200).json({ success: true, message: `${job.title} has been deleted.` });
};
