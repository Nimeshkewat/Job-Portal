import { Request, Response } from "express";
import { prisma } from "../../lib/prisma.js";

export const getDashboard = async (_req: Request, res: Response) => {
  const [
    totalUsers,
    students,
    recruiters,
    blockedUsers,
    totalCompanies,
    pendingCompanies,
    approvedCompanies,
    rejectedCompanies,
    totalJobs,
    totalApplications,
    recentCompanies,
    recentJobs,
  ] = await Promise.all([
    prisma.user.count(),
    prisma.user.count({ where: { role: "student" } }),
    prisma.user.count({ where: { role: "recruiter" } }),
    prisma.user.count({ where: { isBlocked: true } }),
    prisma.company.count(),
    prisma.company.count({ where: { approvalStatus: "pending" } }),
    prisma.company.count({ where: { approvalStatus: "approved" } }),
    prisma.company.count({ where: { approvalStatus: "rejected" } }),
    prisma.job.count(),
    prisma.application.count(),
    prisma.company.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        approvalStatus: true,
        createdAt: true,
      },
    }),
    prisma.job.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        title: true,
        createdAt: true,
        company: { select: { id: true, name: true } },
      },
    }),
  ]);

  res.status(200).json({
    success: true,
    dashboard: {
      users: { total: totalUsers, students, recruiters, blocked: blockedUsers },
      companies: {
        total: totalCompanies,
        pending: pendingCompanies,
        approved: approvedCompanies,
        rejected: rejectedCompanies,
      },
      jobs: { total: totalJobs },
      applications: { total: totalApplications },
      recentCompanies,
      recentJobs,
    },
  });
};
