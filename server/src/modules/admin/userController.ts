import { Request, Response } from "express";
import { prisma } from "../../lib/prisma.js";
import { ApiError } from "../../utils/api-error.js";
import { paginate } from "../../utils/paginate.js";
import { Prisma } from "../../generated/prisma/client.js";
import { userListQuerySchema } from "./adminSchema.js";

export const listUsers = async (req: Request, res: Response) => {
  const parsedQuery = userListQuerySchema.safeParse(req.query);
  if (!parsedQuery.success) {
    throw new ApiError(400, "Invalid user list filters.");
  }

  const { page, limit, search, role, isBlocked, isVerified, isDeactivated } = parsedQuery.data;
  const where: Prisma.UserWhereInput = {
    ...(role && { role }),
    ...(isBlocked !== undefined && { isBlocked }),
    ...(isVerified !== undefined && { isVerified }),
    ...(isDeactivated !== undefined && { isDeactivated }),
    ...(search && {
      OR: [
        { fullname: { contains: search, mode: "insensitive" } },
        { email: { contains: search, mode: "insensitive" } },
      ],
    }),
  };

  const { data: users, pagination } = await paginate({
    page,
    limit,
    findMany: ({ skip, take }) =>
      prisma.user.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          fullname: true,
          email: true,
          role: true,
          isBlocked: true,
          isVerified: true,
          isDeactivated: true,
          imageUrl: true,
          createdAt: true,
        },
      }),
    count: () => prisma.user.count({ where }),
  });

  res.status(200).json({ success: true, users, pagination });
};

export const getUserDetails = async (req: Request, res: Response) => {
  const { userId } = req.params;
  if (typeof userId !== "string") throw new ApiError(400, "Invalid user id.");

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      fullname: true,
      email: true,
      phoneNumber: true,
      role: true,
      isBlocked: true,
      isVerified: true,
      isDeactivated: true,
      bio: true,
      skills: true,
      imageUrl: true,
      createdAt: true,
      updatedAt: true,
      company: {
        select: {
          id: true,
          name: true,
          location: true,
          approvalStatus: true,
        },
      },
      _count: { select: { applications: true } },
    },
  });
  if (!user) throw new ApiError(404, "User Not Found.");

  res.status(200).json({ success: true, user });
};

export const blockUser = async (req: Request, res: Response) => {
  const { userId } = req.params;
  if (typeof userId !== "string") throw new ApiError(400, "Invalid user id.");
  if (userId === req.user.userId) {
    throw new ApiError(400, "You cannot block your own admin account.");
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { fullname: true, id: true, isBlocked: true, role: true },
  });
  if (!user) throw new ApiError(404, "User Not Found.");
  if (user.role === "admin") {
    throw new ApiError(403, "Admin accounts cannot be blocked through this endpoint.");
  }
  if (user.isBlocked) {
    return res.status(200).json({
      success: true,
      message: `${user.fullname} is already blocked.`,
      user,
    });
  }

  const updatedUser = await prisma.user.update({
    where: { id: user.id },
    data: { isBlocked: true },
    select: { id: true, fullname: true, isBlocked: true },
  });
  res.status(200).json({
    success: true,
    message: `${user.fullname} has been blocked.`,
    user: updatedUser,
  });
};

export const unblockUser = async (req: Request, res: Response) => {
  const { userId } = req.params;
  if (typeof userId !== "string") throw new ApiError(400, "Invalid user id.");

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { fullname: true, id: true, isBlocked: true },
  });
  if (!user) throw new ApiError(404, "User Not Found.");
  if (!user.isBlocked) {
    return res.status(200).json({
      success: true,
      message: `${user.fullname} is already unblocked.`,
      user,
    });
  }

  const updatedUser = await prisma.user.update({
    where: { id: user.id },
    data: { isBlocked: false },
    select: { id: true, fullname: true, isBlocked: true },
  });
  res.status(200).json({
    success: true,
    message: `${user.fullname} has been unblocked.`,
    user: updatedUser,
  });
};
