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
import { sendMail } from "../../utils/mails.js";
import {
  passwordResetSuccessEmail,
  resetPasswordEmail,
  verifyEmailOtpTemplate,
} from "./authEmailTemplate.js";
import { redis } from "../../config/redis.js";

const generateOtp = () => crypto.randomInt(100000, 1000000).toString();
const hashOtp = (otp: string) => crypto.createHash("sha256").update(otp).digest("hex");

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
      isVerified: false,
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

  const otp = generateOtp();
  const hashedOtp = hashOtp(otp);

  const otpKey = `otp:${user.email}`;
  await redis.set(otpKey, hashedOtp, { EX: 300 });
  try {
    await sendMail(user.email, "Verify Your Email", verifyEmailOtpTemplate(otp));
  } catch (emailError) {
    let cleanupFailed = false;

    try {
      await prisma.user.delete({ where: { id: user.id } });
      await redis.del(otpKey);
    } catch (cleanupError) {
      console.error("Failed to remove account after verification email failure:", cleanupError);
      cleanupFailed = true;
    }

    if (cleanupFailed) {
      throw new ApiError(
        500,
        "Registration could not be completed. Please contact support before trying again.",
      );
    }

    throw emailError;
  }

  res.status(201).json({
    success: true,
    message: "Registration successful.",
    user,
  });
};

export const verifyEmail = async (req: Request, res: Response) => {
  const { email, otp } = req.body;
  if (!email || !otp) throw new ApiError(400, "OTP or email is missing.");

  const storedHash = await redis.get(`otp:${email}`);
  if (!storedHash) throw new ApiError(400, "OTP expired or invalid.");

  const incomingHash = hashOtp(otp);
  if (storedHash !== incomingHash) throw new ApiError(400, "Invalid OTP.");

  const user = await prisma.user.update({
    where: { email },
    data: { isVerified: true },
    select: { id: true, email: true, isVerified: true },
  });

  await redis.del(`otp:${email}`);
  res.status(200).json({ success: true, message: "Email Verified Successfully.", user });
};

export const resendOtp = async (req: Request, res: Response) => {
  const { email } = req.body;
  if (!email) throw new ApiError(400, "Email is required.");

  const user = await prisma.user.findUnique({
    where: { email },
    select: { email: true, isVerified: true },
  });

  if (!user) throw new ApiError(404, "User Not Found.");
  if (user.isVerified) throw new ApiError(400, "Email is already verified.");

  const cooldownBy = `otp_cooldown:${email}`;
  const isCooldown = await redis.get(cooldownBy);
  if (isCooldown) {
    throw new ApiError(400, "Please wait 60 seconds before requesting a new OTP.");
  }

  const otp = generateOtp();
  const hashedOtp = hashOtp(otp);

  await redis.set(`otp:${user.email}`, hashedOtp, { EX: 300 });
  await redis.set(cooldownBy, "1", { EX: 60 });
  await sendMail(user.email, "Verify Your Email", verifyEmailOtpTemplate(otp));

  res.status(200).json({ success: true, message: "OTP resent successfully." });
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
      isVerified: true,
      isBlocked: true,
      isDeactivated: true,
    },
  });

  if (!user) {
    throw new ApiError(400, "Invalid Credentials.");
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new ApiError(400, "Invalid Credentials.");
  }

  if (user.isBlocked) throw new ApiError(403, "Your Account has been blocked.");
  if (!user.isVerified) throw new ApiError(403, "Please verify your email before login.");

  const refreshTokenHash = setAuthCookies(res, user.id, user.role);
  await prisma.user.update({
    where: { id: user.id },
    data: {
      refreshToken: refreshTokenHash,
      refreshTokenExpiresAt: refreshTokenExpire(),
      isDeactivated: false,
    },
  });

  res.status(200).json({
    success: true,
    message: user.isDeactivated
      ? "Welcome back! Your account has been reactivated."
      : "Login Successfully.",
    user: { id: user.id, fullname: user.fullname, email: user.email, role: user.role },
  });
};

export const logout = async (req: Request, res: Response) => {
  const refreshToken = req.cookies?.refreshToken;

  if (refreshToken) {
    const refreshTokenHash = hashRefreshToken(refreshToken);
    await prisma.user.updateMany({
      where: { refreshToken: refreshTokenHash },
      data: { refreshToken: null, refreshTokenExpiresAt: null },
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
  } catch {
    throw new ApiError(401, `Invalid Refresh Token`);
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
      isBlocked: true,
      isDeactivated: true,
      isVerified: true,
      refreshToken: true,
      refreshTokenExpiresAt: true,
    },
  });

  if (
    !user ||
    user.isBlocked === true ||
    user.isDeactivated === true ||
    user.isVerified === false ||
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
  await sendMail(user.email, "Reset your password", resetPasswordEmail(resetLink.toString()));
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

  await sendMail(user.email, "Your password was changed", passwordResetSuccessEmail(user.fullname));

  res
    .clearCookie("accessToken", accessCookieOption())
    .clearCookie("refreshToken", refreshCookieOption())
    .status(200)
    .json({ success: true, message: "Password reset successfully." });
};
