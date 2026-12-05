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
