import express from "express";
import isAuthenticated from "../../middleware/isAuthenticated.js";
import validate from "../../middleware/validate.js";
import {
  deactivateAccount,
  deleteImage,
  deleteResume,
  fetchProfile,
  updatePassword,
  updateProfile,
  uploadResume as uploadResumeController,
} from "./userController.js";
import { deactivateSchema, updatePasswordSchema, updateProfileSchema } from "./userSchema.js";
import upload from "../../middleware/multer.js";
import uploadResumeMiddleware from "../../middleware/uploadResume.js";
import { mutationLimiter, uploadLimiter } from "../../middleware/rateLimiters.js";

const router = express.Router();

router.get("/", isAuthenticated, fetchProfile);
router.patch(
  "/",
  isAuthenticated,
  mutationLimiter,
  uploadLimiter,
  upload.single("image"),
  validate(updateProfileSchema),
  updateProfile,
);
router.patch(
  "/resume",
  isAuthenticated,
  mutationLimiter,
  uploadLimiter,
  uploadResumeMiddleware.single("resume"),
  uploadResumeController,
);
router.delete("/resume", isAuthenticated, mutationLimiter, deleteResume);
router.patch(
  "/change-password",
  isAuthenticated,
  mutationLimiter,
  validate(updatePasswordSchema),
  updatePassword,
);
router.delete("/", isAuthenticated, mutationLimiter, deleteImage);
router.patch(
  "/deactivate",
  isAuthenticated,
  mutationLimiter,
  validate(deactivateSchema),
  deactivateAccount,
);

export default router;
