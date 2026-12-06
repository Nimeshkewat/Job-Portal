import { NextFunction, Request, Response } from "express";
import { ApiError } from "../utils/api-error.js";
import { verifyAccessToken } from "../utils/tokens.js";
import { prisma } from "../lib/prisma.js";

const isAuthenticated = async (req: Request, _res: Response, next: NextFunction) => {
  const accessToken = req.cookies.accessToken;
  if (!accessToken) throw new ApiError(401, "Invalid Access Token.");

  let decoded;
  try {
    decoded = verifyAccessToken(accessToken);
  } catch {
    throw new ApiError(401, "Invalid Access Token.");
  }

  if (decoded.type !== "access") {
    throw new ApiError(401, "Invalid Access Token.");
  }

  const user = await prisma.user.findUnique({
    where: { id: decoded.userId },
    select: { id: true, isBlocked: true, isVerified: true, isDeactivated: true, role: true },
  });

  if (!user) throw new ApiError(401, "User Not Found.");
  if (user.isBlocked) throw new ApiError(403, "Your Account has been blocked.");
  if (user.isDeactivated)
    throw new ApiError(403, "Your Account is deactivated. Please log in to reactivate.");
  if (!user.isVerified) throw new ApiError(403, "Please verify your email before login.");

  req.user = {
    userId: user.id,
    role: user.role,
  };
  next();
};

export default isAuthenticated;
