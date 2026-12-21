import express from "express";
import {
  forgotPassword,
  login,
  logout,
  refresh,
  register,
  resendOtp,
  resetPassword,
  verifyEmail,
} from "./authController.js";
import validate from "../../middleware/validate.js";
import {
  forgotPasswordSchema,
  loginSchema,
  registerSchema,
  resendOtpSchema,
  resetPasswordSchema,
  verifyEmailSchema,
} from "./authSchema.js";
import {
  loginLimiter,
  otpLimiter,
  passwordResetLimiter,
  registerLimiter,
} from "../../middleware/rateLimiters.js";

const router = express.Router();

router.post("/register", registerLimiter, validate(registerSchema), register);
router.post("/verify-email", otpLimiter, validate(verifyEmailSchema), verifyEmail);
router.post("/resend-otp", otpLimiter, validate(resendOtpSchema), resendOtp);
router.post("/login", loginLimiter, validate(loginSchema), login);
router.post("/logout", logout);
router.post("/refresh", refresh);
router.post(
  "/forgot-password",
  passwordResetLimiter,
  validate(forgotPasswordSchema),
  forgotPassword,
);
router.post("/reset-password", passwordResetLimiter, validate(resetPasswordSchema), resetPassword);

export default router;
