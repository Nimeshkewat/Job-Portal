import { rateLimit } from "express-rate-limit";

interface LimiterOptions {
  windowMs: number;
  limit: number;
  error: string;
}

const createLimiter = ({ windowMs, limit, error }: LimiterOptions) => {
  return rateLimit({
    windowMs,
    limit,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: { success: false, status: 429, error },
  });
};

export const globalLimiter = createLimiter({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  error: "Too many requests. Please try again in 15 minutes.",
});

export const registerLimiter = createLimiter({
  windowMs: 15 * 60 * 1000,
  limit: 3,
  error: "Too many registration attempts. Please try again in 15 minutes.",
});

export const loginLimiter = createLimiter({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  error: "Too many login attempts. Please try again in 15 minutes.",
});

export const otpLimiter = createLimiter({
  windowMs: 10 * 60 * 1000,
  limit: 3,
  error: "Too many OTP requests. Please try again in 10 minutes.",
});

export const passwordResetLimiter = createLimiter({
  windowMs: 60 * 60 * 1000,
  limit: 5,
  error: "Too many password reset attempts. Please try again in 1 hour.",
});

export const mutationLimiter = createLimiter({
  windowMs: 15 * 60 * 1000,
  limit: 60,
  error: "Too many actions performed. Please try again in 15 minutes.",
});

export const uploadLimiter = createLimiter({
  windowMs: 60 * 60 * 1000,
  limit: 10,
  error: "Too many uploads. Please try again in 1 hour.",
});
