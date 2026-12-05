import { Request, Response } from "express";
import { ApiError } from "../../utils/api-error.js";
import { prisma } from "../../lib/prisma.js";

export const applyJob = async (req: Request, res: Response) => {
  const { userId } = req.user;

  const { jobId } = req.params;
  if (typeof jobId !== "string") throw new ApiError(400, "Invalid job id.");

  const existingApplication = await prisma.application.findFirst({
    where: { jobId, applicantId: userId },
  });
  if (existingApplication) throw new ApiError(400, "You have already applied for this job.");

  const job = await prisma.job.findUnique({ where: { id: jobId } });
  if (!job) throw new ApiError(404, "Job Not Found.");

  const application = await prisma.application.create({
    data: { jobId, applicantId: userId },
  });

  res.status(201).json({ success: true, message: "Job Applied Successfully.", application });
};
