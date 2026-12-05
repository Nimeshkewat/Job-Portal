import { Request, Response } from "express";
import { prisma } from "../../lib/prisma.js";
import { ApiError } from "../../utils/api-error.js";

export const postJob = async (req: Request, res: Response) => {
  const { title, description, requirements, salary, experience, location, jobType, position } =
    req.body;
  const { userId } = req.user;

  const company = await prisma.company.findUnique({
    where: { userId },
    select: { id: true, userId: true },
  });
  if (!company) throw new ApiError(404, "Company Not Found.");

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
