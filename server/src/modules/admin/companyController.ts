import { Request, Response } from "express";
import { Prisma } from "../../generated/prisma/client.js";
import { prisma } from "../../lib/prisma.js";
import { ApiError } from "../../utils/api-error.js";
import { paginate } from "../../utils/paginate.js";
import { companyListQuerySchema } from "./adminSchema.js";

export const listCompanies = async (req: Request, res: Response) => {
  const parsedQuery = companyListQuerySchema.safeParse(req.query);
  if (!parsedQuery.success) {
    throw new ApiError(400, "Invalid company list filters.");
  }

  const { page, limit, search, approvalStatus } = parsedQuery.data;
  const where: Prisma.CompanyWhereInput = {
    ...(approvalStatus && { approvalStatus }),
    ...(search && {
      OR: [
        { name: { contains: search, mode: "insensitive" } },
        { location: { contains: search, mode: "insensitive" } },
        {
          user: {
            is: {
              OR: [
                { fullname: { contains: search, mode: "insensitive" } },
                { email: { contains: search, mode: "insensitive" } },
              ],
            },
          },
        },
      ],
    }),
  };

  const { data: companies, pagination } = await paginate({
    page,
    limit,
    findMany: ({ skip, take }) =>
      prisma.company.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          name: true,
          location: true,
          logoUrl: true,
          approvalStatus: true,
          reviewedAt: true,
          createdAt: true,
          user: { select: { id: true, fullname: true, email: true } },
          _count: { select: { jobs: true } },
        },
      }),
    count: () => prisma.company.count({ where }),
  });

  res.status(200).json({ success: true, companies, pagination });
};

export const companyDetails = async (req: Request, res: Response) => {
  const { id } = req.params;
  if (typeof id !== "string") throw new ApiError(400, "Invalid company id.");

  const company = await prisma.company.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      description: true,
      website: true,
      location: true,
      logoUrl: true,
      approvalStatus: true,
      reviewedAt: true,
      createdAt: true,
      updatedAt: true,
      user: { select: { id: true, fullname: true, email: true, isBlocked: true } },
      jobs: {
        take: 20,
        select: {
          id: true,
          title: true,
          location: true,
          jobType: true,
          createdAt: true,
          _count: { select: { applications: true } },
        },
        orderBy: { createdAt: "desc" },
      },
    },
  });
  if (!company) throw new ApiError(404, "Company Not Found.");

  res.status(200).json({ success: true, company });
};

export const approveCompany = async (req: Request, res: Response) => {
  const { id } = req.params;
  if (typeof id !== "string") throw new ApiError(400, "Invalid company id.");

  const company = await prisma.company.findUnique({
    where: { id },
    select: { id: true, name: true, approvalStatus: true },
  });
  if (!company) throw new ApiError(404, "Company Not Found.");
  if (company.approvalStatus === "approved") {
    return res.status(200).json({
      success: true,
      message: `${company.name} is already approved.`,
    });
  }

  await prisma.company.update({
    where: { id: company.id },
    data: { approvalStatus: "approved", reviewedAt: new Date() },
  });
  res.status(200).json({ success: true, message: `${company.name} has been approved.` });
};

export const rejectCompany = async (req: Request, res: Response) => {
  const { id } = req.params;
  if (typeof id !== "string") throw new ApiError(400, "Invalid company id.");

  const company = await prisma.company.findUnique({
    where: { id },
    select: { id: true, name: true, approvalStatus: true },
  });
  if (!company) throw new ApiError(404, "Company Not Found.");
  if (company.approvalStatus === "rejected") {
    return res.status(200).json({
      success: true,
      message: `${company.name} is already rejected.`,
    });
  }

  await prisma.company.update({
    where: { id: company.id },
    data: { approvalStatus: "rejected", reviewedAt: new Date() },
  });
  res.status(200).json({ success: true, message: `${company.name} has been rejected.` });
};
