import { Request, Response } from "express";
import { prisma } from "../../lib/prisma.js";
import { ApiError } from "../../utils/api-error.js";

export const fetchProfile = async (req: Request, res: Response) => {
  const { userId } = req.user;

  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: { profile: true },
  });

  if (!user) throw new ApiError(404, "User Not Found.");
  res.status(200).json({ success: true, user: user });
};
