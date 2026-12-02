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
import crypto from "node:crypto";
import { sendResetPasswordEmail } from "../../utils/mails.js";
import { passwordResetSuccessEmail, resetPasswordEmail } from "./authEmailTemplate.js";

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
    throw new ApiError(401, `Invalid Refresh Token.${error}`);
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

export const forgotPassword = async (req: Request, res: Response) => {
  const { email } = req.body;

  const user = await prisma.user.findUnique({
    where: { email },
    select: { id: true, email: true },
  });
  if (!user) throw new ApiError(404, "User Not Found.");

  const frontendUrl = process.env.FRONTEND_URL;
  if (!frontendUrl) throw new ApiError(500, "FRONTEND_URL environment variable is missing.");

  const rawResetToken = crypto.randomBytes(32).toString("hex");
  const resetPasswordToken = crypto.createHash("sha256").update(rawResetToken).digest("hex");
  const resetPasswordTokenExpiresAt = new Date(Date.now() + 10 * 60 * 1000);

  await prisma.user.update({
    where: { id: user.id },
    data: { resetPasswordToken, resetPasswordTokenExpiresAt },
  });

  const resetLink = `${frontendUrl}/reset-password/${rawResetToken}`;
  await sendResetPasswordEmail(
    user.email,
    "Reset your password",
    resetPasswordEmail(resetLink.toString()),
  );
  res.status(200).json({ success: true, message: "Forgot password link sent to your email." });
};

export const resetPassword = async (req: Request, res: Response) => {
  const { rawResetToken, newPassword } = req.body;

  const resetPasswordToken = crypto.createHash("sha256").update(rawResetToken).digest("hex");
  const user = await prisma.user.findFirst({
    where: {
      resetPasswordToken,
      resetPasswordTokenExpiresAt: { gt: new Date() },
    },
    select: { id: true, email: true, fullname: true },
  });
  if (!user) throw new ApiError(400, "Invalid or expired reset token.");

  const hashedPassword = await bcrypt.hash(newPassword, 10);
  const result = await prisma.user.updateMany({
    where: {
      id: user.id,
      resetPasswordToken,
      resetPasswordTokenExpiresAt: { gt: new Date() },
    },
    data: {
      password: hashedPassword,
      resetPasswordToken: null,
      resetPasswordTokenExpiresAt: null,
      refreshToken: null,
      refreshTokenExpiresAt: null,
    },
  });
  if (result.count !== 1) throw new ApiError(400, "Invalid or expired reset token.");

  await sendResetPasswordEmail(
    user.email,
    "Your password was changed",
    passwordResetSuccessEmail(user.fullname),
  );

  res
    .clearCookie("accessToken", accessCookieOption())
    .clearCookie("refreshToken", refreshCookieOption())
    .status(200)
    .json({ success: true, message: "Password reset successfully." });
};
