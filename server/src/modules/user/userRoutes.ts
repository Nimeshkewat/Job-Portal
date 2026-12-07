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

const router = express.Router();

router.get("/", isAuthenticated, fetchProfile);
router.patch(
  "/",
  isAuthenticated,
  upload.single("image"),
  validate(updateProfileSchema),
  updateProfile,
);
router.patch(
  "/resume",
  isAuthenticated,
  uploadResumeMiddleware.single("resume"),
  uploadResumeController,
);
router.delete("/resume", isAuthenticated, deleteResume);
router.patch("/change-password", isAuthenticated, validate(updatePasswordSchema), updatePassword);
router.delete("/", isAuthenticated, deleteImage);
router.patch("/deactivate", isAuthenticated, validate(deactivateSchema), deactivateAccount);

export default router;
