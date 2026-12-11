import { Request, Response } from "express";
import { prisma } from "../../lib/prisma.js";
import { ApiError } from "../../utils/api-error.js";
import { v2 as cloudinary } from "cloudinary";
import uploadImage from "../../utils/uploadImage.js";

export const registerCompany = async (req: Request, res: Response) => {
  const { userId } = req.user;
  const { name, location } = req.body;

  const existingCompany = await prisma.company.findUnique({
    where: { userId },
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
    where: { userId },
  });
  if (!company) throw new ApiError(404, "Company Not Found.");

  res.status(200).json({ success: true, company });
};

export const updateCompany = async (req: Request, res: Response) => {
  const { name, website, location, description } = req.body;
  const { userId } = req.user;

  const company = await prisma.company.findUnique({
    where: { userId },
    select: {
      id: true,
      logoUrl: true,
      logoUrlPublicId: true,
      name: true,
      location: true,
      website: true,
      description: true,
    },
  });
  if (!company) throw new ApiError(404, "Company Not Found.");

  let logoUrl: string | undefined;
  let logoUrlPublicId: string | undefined;

  if (req.file && req.file.buffer) {
    if (company.logoUrlPublicId) {
      await cloudinary.uploader.destroy(company.logoUrlPublicId);
    }

    const result = await uploadImage(req.file.buffer, { folder: "Job-Potal-Company-Image" });
    logoUrl = result.secure_url;
    logoUrlPublicId = result.public_id;
  }

  const updatedCompany = await prisma.company.update({
    where: { id: company.id },
    data: {
      ...(logoUrl && { logoUrl, logoUrlPublicId }),
      name: name ?? company.name,
      location: location ?? company.location,
      website: website ?? company.website,
      description: description ?? company.description,
      approvalStatus: "pending",
      reviewedAt: null,
    },
  });

  res.status(200).json({ success: true, message: "Company Updated.", company: updatedCompany });
};

export const deleteCompany = async (req: Request, res: Response) => {
  const { userId } = req.user;

  await prisma.$transaction(async (tx) => {
    const company = await tx.company.findUnique({
      where: { userId },
      select: { id: true },
    });

    if (!company) throw new ApiError(404, "Company Not Found.");

    await tx.job.deleteMany({
      where: { companyId: company.id },
    });

    await tx.company.delete({
      where: { id: company.id },
    });
  });

  res.status(200).json({
    success: true,
    message: "Company Deleted.",
  });
};
