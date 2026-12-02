import type { Request, Response } from "express";
import { prisma } from "../../lib/prisma.js";
import bcrypt from "bcryptjs";
import { ApiError } from "../../utils/api-error.js";
import {
  accessCookieOption,
  hashRefreshToken,
  refreshCookieOption,
  refreshTokenExpire,
  setAuthCookies,
  verifyRefreshToken,
} from "../../utils/tokens.js";

export const register = async (req: Request, res: Response) => {
  const { fullname, email, password, phoneNumber, role } = req.body;

  const existingUser = await prisma.user.findUnique({
    where: { email },
    select: { email: true },
  });
  if (existingUser) {
    throw new ApiError(400, "User Already Exist.");
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: {
      fullname,
      email,
      password: hashedPassword,
      phoneNumber,
      role,
    },
    select: {
      id: true,
      fullname: true,
      email: true,
      phoneNumber: true,
      role: true,
      createdAt: true,
    },
  });

  res.status(201).json({
    success: true,
    message: "Registration successful.",
    user,
  });
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const user = await prisma.user.findUnique({
    where: { email },
    select: {
      id: true,
      fullname: true,
      email: true,
      password: true,
      role: true,
    },
  });

  if (!user) {
    throw new ApiError(400, "Invalid Credentials.");
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new ApiError(400, "Invalid Credentials.");
  }

  const refreshTokenHash = setAuthCookies(res, user.id, user.role);
  await prisma.user.update({
    where: { id: user.id },
    data: {
      refreshToken: refreshTokenHash,
      refreshTokenExpiresAt: refreshTokenExpire(),
    },
  });

  res.status(200).json({
    success: true,
    message: "Login Successfully.",
    user: { id: user.id, fullname: user.fullname, email: user.email, role: user.role },
  });
};

export const logout = async (req: Request, res: Response) => {
  const refreshToken = req.cookies?.refreshToken;

  if (refreshToken) {
    const refreshTokenHash = hashRefreshToken(refreshToken);
    await prisma.user.updateMany({
      where: { refreshToken: refreshTokenHash },
      data: { refreshToken: "", refreshTokenExpiresAt: "" },
    });
  }

  res
    .clearCookie("accessToken", accessCookieOption())
    .clearCookie("refreshToken", refreshCookieOption())
    .status(200)
    .json({ success: true, message: "Logout Successfully" });
};

export const refresh = async (req: Request, res: Response) => {
  const refreshToken = req.cookies?.refreshToken;
  if (!refreshToken) throw new ApiError(401, "Refresh Token is Required.");

  let decoded;
  try {
    decoded = verifyRefreshToken(refreshToken);
  } catch (error) {
    throw new ApiError(401, "Invalid Refresh Token.");
  }

  if (decoded.type !== "refresh" || typeof decoded.userId !== "string") {
    throw new ApiError(401, "Invalid Refresh Token.");
  }

  const refreshTokenHash = hashRefreshToken(refreshToken);
  const user = await prisma.user.findUnique({
    where: { id: decoded.userId },
    select: {
      id: true,
      role: true,
      refreshToken: true,
      refreshTokenExpiresAt: true,
    },
  });

  if (
    !user ||
    user.refreshToken !== refreshTokenHash ||
    (user.refreshTokenExpiresAt && user.refreshTokenExpiresAt < new Date())
  ) {
    throw new ApiError(401, "Invalid or Expired Refresh Token.");
  }

  const nextRefreshTokenHash = setAuthCookies(res, user.id, user.role);
  await prisma.user.update({
    where: { id: user.id },
    data: {
      refreshToken: nextRefreshTokenHash,
      refreshTokenExpiresAt: refreshTokenExpire(),
    },
  });

  res.status(200).json({ success: true, message: "Token Refreshed." });
};
