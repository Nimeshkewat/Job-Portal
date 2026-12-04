import { Request, Response } from "express";
import { prisma } from "../../lib/prisma.js";
import { ApiError } from "../../utils/api-error.js";

export const registerCompany = async (req: Request, res: Response) => {
  const { userId } = req.user;
  const { name, location } = req.body;

  const existingCompany = await prisma.company.findUnique({
    where: { id: userId },
  });
  if (existingCompany) throw new ApiError(400, "Company already exist.");

  const company = await prisma.company.create({
    data: { userId, name, location },
  });

  res.status(201).json({ success: true, message: "Company Registered Successfully", company });
};

export const fetchCompany = async (req: Request, res: Response) => {
  const { userId } = req.user;

  const company = await prisma.company.findUnique({
    where: { id: userId },
  });
  if (!company) throw new ApiError(404, "Company Not Found.");

  res.status(200).json({ success: true, company });
};
