import { Request, Response } from "express";
import { prisma } from "../../lib/prisma.js";
import { ApiError } from "../../utils/api-error.js";
import { paginate } from "../../utils/paginate.js";
import { Prisma } from "../../generated/prisma/client.js";
import { CompanyApprovalStatus } from "../../generated/prisma/enums.js";

export const postJob = async (req: Request, res: Response) => {
  const { title, description, requirements, salary, experience, location, jobType, position } =
    req.body;
  const { userId } = req.user;

  const company = await prisma.company.findUnique({
    where: { userId },
    select: { id: true, approvalStatus: true },
  });
  if (!company) throw new ApiError(404, "Company Not Found.");
  if (company.approvalStatus !== CompanyApprovalStatus.approved) {
    throw new ApiError(403, "Your company must be approved before posting jobs.");
  }

  const job = await prisma.job.create({
    data: {
      companyId: company.id,
      title,
      description,
      requirements,
      salary,
      experience,
      location,
      jobType,
      position,
    },
  });

  res.status(201).json({ success: true, message: "Job Posted.", job });
};

export const updateJob = async (req: Request, res: Response) => {
  const { title, description, requirements, salary, experience, location, jobType, position } =
    req.body;
  const { userId } = req.user;

  const { jobId } = req.params;
  if (typeof jobId !== "string") throw new ApiError(400, "Invalid job id.");

  const company = await prisma.company.findUnique({
    where: { userId },
    select: { id: true, userId: true },
  });
  if (!company) throw new ApiError(404, "Company Not Found.");

  const existingJob = await prisma.job.findFirst({ where: { id: jobId, companyId: company.id } });
  if (!existingJob) throw new ApiError(404, "Job Not Found.");

  const job = await prisma.job.update({
    where: { id: jobId, companyId: company.id },
    data: {
      title: title ?? existingJob.title,
      description: description ?? existingJob.description,
      requirements: requirements ?? existingJob.requirements,
      salary: salary ?? existingJob.salary,
      experience: experience ?? existingJob.experience,
      location: location ?? existingJob.location,
      jobType: jobType ?? existingJob.jobType,
      position: position ?? existingJob.position,
    },
  });

  res.status(200).json({ success: true, message: "Job Updated.", job });
};

export const deleteJob = async (req: Request, res: Response) => {
  const { userId } = req.user;
  const { jobId } = req.params;
  if (typeof jobId !== "string") throw new ApiError(400, "Invalid job id.");

  const company = await prisma.company.findUnique({
    where: { userId: userId },
    select: { id: true },
  });
  if (!company) throw new ApiError(404, "Company Not Found.");

  const job = await prisma.job.findFirst({
    where: { id: jobId, companyId: company.id },
    select: { id: true },
  });
  if (!job) throw new ApiError(404, "Job Not Found.");

  await prisma.job.delete({
    where: { id: job.id, companyId: company.id },
  });

  res.status(200).json({ success: true, message: "Job Deleted." });
};

export const fetchRecruiterJobs = async (req: Request, res: Response) => {
  const { userId } = req.user;

  const jobs = await prisma.job.findMany({
    where: {
      company: {
        is: { userId },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  res.status(200).json({ success: true, jobs });
};

export const fetchJobs = async (req: Request, res: Response) => {
  const page = req.query.page === undefined ? undefined : Number(req.query.page);
  const limit = req.query.limit === undefined ? undefined : Number(req.query.limit);

  const search = typeof req.query.search === "string" ? req.query.search.trim() : undefined;
  const jobType = typeof req.query.jobType === "string" ? req.query.jobType.trim() : undefined;
  const position = typeof req.query.position === "string" ? req.query.position.trim() : undefined;
  const location = typeof req.query.location === "string" ? req.query.location.trim() : undefined;

  const salary = req.query.salary ? Number(req.query.salary) : undefined;
  const experience = req.query.experience ? Number(req.query.experience) : undefined;

  const where: Prisma.JobWhereInput = {
    company: {
      is: {
        user: {
          is: {
            isBlocked: false,
            isDeactivated: false,
            isVerified: true,
          },
        },
        approvalStatus: CompanyApprovalStatus.approved,
      },
    },
    ...(search && {
      OR: [
        { title: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
        { requirements: { has: search } },
        {
          company: {
            is: { name: { contains: search, mode: "insensitive" } },
          },
        },
      ],
    }),

    ...(jobType && { jobType: { contains: jobType, mode: "insensitive" } }),
    ...(position && { position: { contains: position, mode: "insensitive" } }),
    ...(location && { location: { contains: location, mode: "insensitive" } }),
    ...(salary !== undefined && !isNaN(salary) && { salary: { gte: salary } }),
    ...(experience !== undefined && !isNaN(experience) && { experience: { equals: experience } }),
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
        include: {
          company: {
            select: {
              id: true,
              name: true,
              location: true,
              logoUrl: true,
            },
          },
        },
      }),
    count: () => prisma.job.count({ where }),
  });

  res.status(200).json({ success: true, jobs, pagination });
};

export const fetchJob = async (req: Request, res: Response) => {
  const { jobId } = req.params;
  if (typeof jobId !== "string") throw new ApiError(400, "Invalid job id.");

  const job = await prisma.job.findFirst({
    where: {
      id: jobId,
      company: {
        is: {
          user: {
            is: {
              isBlocked: false,
              isDeactivated: false,
              isVerified: true,
            },
          },
          approvalStatus: CompanyApprovalStatus.approved,
        },
      },
    },
    include: {
      company: {
        select: {
          id: true,
          name: true,
          location: true,
          logoUrl: true,
          description: true,
          website: true,
        },
      },
    },
  });
  if (!job) throw new ApiError(404, "Job Not Found.");

  res.status(200).json({ success: true, job });
};
