import { Request, Response } from "express";
import { ApiError } from "../../utils/api-error.js";
import { prisma } from "../../lib/prisma.js";
import { paginate } from "../../utils/paginate.js";
import { ApplicationStatus, CompanyApprovalStatus } from "../../generated/prisma/enums.js";

export const applyJob = async (req: Request, res: Response) => {
  const { userId } = req.user;
  if (req.user.role !== "student") throw new ApiError(403, "Only candidates can apply for jobs.");

  const { jobId } = req.params;
  if (typeof jobId !== "string") throw new ApiError(400, "Invalid job id.");

  const existingApplication = await prisma.application.findFirst({
    where: { jobId, applicantId: userId },
  });
  if (existingApplication) throw new ApiError(400, "You have already applied for this job.");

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
    select: { id: true },
  });
  if (!job) throw new ApiError(404, "Job Not Found.");

  const application = await prisma.application.create({
    data: { jobId, applicantId: userId },
  });

  res.status(201).json({ success: true, message: "Job Applied Successfully.", application });
};

export const fetchJobApplicationStatus = async (req: Request, res: Response) => {
  const { userId } = req.user;
  const { jobId } = req.params;
  if (typeof jobId !== "string") throw new ApiError(400, "Invalid job id.");

  const application = await prisma.application.findUnique({
    where: { jobId_applicantId: { jobId, applicantId: userId } },
    select: { id: true, status: true, createdAt: true },
  });

  res.status(200).json({ success: true, application });
};

export const fetchAppliedJobs = async (req: Request, res: Response) => {
  const { userId } = req.user;
  const page = req.query.page === undefined ? undefined : Number(req.query.page);
  const limit = req.query.limit === undefined ? undefined : Number(req.query.limit);

  const { data: applications, pagination } = await paginate({
    page,
    limit,
    findMany: ({ skip, take }) =>
      prisma.application.findMany({
        where: { applicantId: userId },
        skip,
        take,
        orderBy: { createdAt: "desc" },
        include: {
          applicant: {
            select: { fullname: true, email: true, id: true, imageUrl: true },
          },
          job: {
            select: {
              id: true,
              title: true,
              description: true,
              position: true,
              salary: true,
              location: true,
              jobType: true,
              company: {
                select: { name: true, location: true, logoUrl: true },
              },
            },
          },
        },
      }),
    count: () => prisma.application.count({ where: { applicantId: userId } }),
  });

  res.status(200).json({ success: true, applications, pagination });
};

export const fetchApplicants = async (req: Request, res: Response) => {
  const { userId } = req.user;
  const { jobId } = req.params;
  if (typeof jobId !== "string") throw new ApiError(400, "Invalid job id.");

  const page = req.query.page === undefined ? undefined : Number(req.query.page);
  const limit = req.query.limit === undefined ? undefined : Number(req.query.limit);

  const company = await prisma.company.findUnique({
    where: { userId },
    select: { id: true },
  });
  if (!company) throw new ApiError(404, "Company Not Found.");

  const job = await prisma.job.findFirst({
    where: { id: jobId, companyId: company.id },
    select: { id: true },
  });
  if (!job) throw new ApiError(404, "Job Not Found.");

  const where = {
    jobId: job.id,
    applicant: {
      is: {
        isBlocked: false,
        isDeactivated: false,
        isVerified: true,
      },
    },
  };

  const { data: applications, pagination } = await paginate({
    page,
    limit,
    findMany: ({ skip, take }) =>
      prisma.application.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: "desc" },
        include: {
          job: {
            select: {
              id: true,
              title: true,
              position: true,
              location: true,
              jobType: true,
            },
          },
          applicant: {
            select: {
              id: true,
              fullname: true,
              email: true,
              phoneNumber: true,
              bio: true,
              skills: true,
              resumeUrl: true,
              resumeOriginalName: true,
              imageUrl: true,
            },
          },
        },
      }),
    count: () => prisma.application.count({ where }),
  });

  res.status(200).json({ success: true, applications, pagination });
};

export const fetchCompanyApplications = async (req: Request, res: Response) => {
  const { userId } = req.user;
  const page = req.query.page === undefined ? undefined : Number(req.query.page);
  const limit = req.query.limit === undefined ? undefined : Number(req.query.limit);

  const company = await prisma.company.findUnique({
    where: { userId },
    select: { id: true },
  });
  if (!company) throw new ApiError(404, "Company Not Found.");

  const where = {
    job: { companyId: company.id },
    applicant: {
      is: {
        isBlocked: false,
        isDeactivated: false,
        isVerified: true,
      },
    },
  };
  const { data: applications, pagination } = await paginate({
    page,
    limit,
    findMany: ({ skip, take }) =>
      prisma.application.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: "desc" },
        include: {
          applicant: {
            select: {
              id: true,
              fullname: true,
              email: true,
              phoneNumber: true,
              bio: true,
              skills: true,
              resumeUrl: true,
              resumeOriginalName: true,
              imageUrl: true,
            },
          },
          job: {
            select: {
              id: true,
              title: true,
              position: true,
              location: true,
              jobType: true,
            },
          },
        },
      }),
    count: () => prisma.application.count({ where }),
  });

  res.status(200).json({ success: true, applications, pagination });
};

export const updateApplicationStatus = async (req: Request, res: Response) => {
  const { status } = req.body;
  const { applicationId } = req.params;
  const { userId } = req.user;
  if (typeof applicationId !== "string") throw new ApiError(400, "Invalid application id.");

  if (status !== ApplicationStatus.ACCEPTED && status !== ApplicationStatus.REJECTED) {
    throw new ApiError(400, "Invalid application status.");
  }

  const company = await prisma.company.findUnique({
    where: { userId },
    select: { id: true },
  });
  if (!company) throw new ApiError(404, "Company Not Found.");

  const existingApplication = await prisma.application.findFirst({
    where: {
      id: applicationId,
      job: { companyId: company.id },
    },
    select: { id: true },
  });
  if (!existingApplication) throw new ApiError(404, "Application Not Found.");

  const application = await prisma.application.update({
    where: { id: existingApplication.id },
    data: { status },
  });

  res.status(200).json({ success: true, message: "Status Updated.", application });
};
