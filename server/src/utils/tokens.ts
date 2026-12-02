import { CookieOptions, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import crypto from "node:crypto";
import { ApiError } from "./api-error.js";

const ACCESS_SECRET = process.env.ACCESS_SECRET;
const REFRESH_SECRET = process.env.REFRESH_SECRET;
if (!ACCESS_SECRET || !REFRESH_SECRET) {
  throw new Error("Missing ACCESS_SECRET or REFRESH_SECRET environment variables");
}

const ACCESS_TOKEN_MINUTES = 15;
const REFRESH_TOKEN_DAYS = 7;
const IS_PROD = process.env.NODE_ENV === "production";

interface TokenPayload extends JwtPayload {
  userId: string;
  role: string;
  type: "access" | "refresh";
}

export const createAccessToken = (userId: string, role: string) => {
  return jwt.sign({ userId, role, type: "access" }, ACCESS_SECRET, {
    expiresIn: `${ACCESS_TOKEN_MINUTES}m`,
  });
};

export const createRefreshToken = (userId: string, role: string) => {
  return jwt.sign({ userId, role, type: "refresh", nonce: crypto.randomUUID() }, REFRESH_SECRET, {
    expiresIn: `${REFRESH_TOKEN_DAYS}d`,
  });
};

export const hashRefreshToken = (token: string) => {
  return crypto.createHash("sha256").update(token).digest("hex");
};

export const refreshTokenExpire = () => {
  return new Date(Date.now() + REFRESH_TOKEN_DAYS * 24 * 60 * 60 * 1000);
};

export const verifyAccessToken = (token: string) => {
  const payload = jwt.verify(token, ACCESS_SECRET) as TokenPayload;
  if (payload.type !== "access") throw new ApiError(401, "Invalid Token Type.");
  return payload;
};

export const verifyRefreshToken = (token: string) => {
  const payload = jwt.verify(token, REFRESH_SECRET) as TokenPayload;
  if (payload.type !== "refresh") throw new ApiError(401, "Invalid Token Type.");
  return payload;
};

export const accessCookieOption = (): CookieOptions => ({
  httpOnly: true,
  secure: IS_PROD,
  sameSite: IS_PROD ? "none" : "strict",
  maxAge: 15 * 60 * 1000,
  path: "/",
});

export const refreshCookieOption = (): CookieOptions => ({
  httpOnly: true,
  secure: IS_PROD,
  sameSite: IS_PROD ? "none" : "strict",
  maxAge: REFRESH_TOKEN_DAYS * 24 * 60 * 60 * 1000,
  path: "/api/v1/auth/refresh",
});

export const setAuthCookies = (res: Response, userId: string, role: string) => {
  const accessToken = createAccessToken(userId, role);
  const refreshToken = createRefreshToken(userId, role);

  res
    .cookie("accessToken", accessToken, accessCookieOption())
    .cookie("refreshToken", refreshToken, refreshCookieOption());

  return hashRefreshToken(refreshToken);
};
