import express from "express";
import isAuthenticated from "../../middleware/isAuthenticated.js";
import upload from "../../middleware/multer.js";
import validate from "../../middleware/validate.js";
import { fetchProfile, updateProfile } from "./userController.js";
import { updateProfileSchema } from "./userSchema.js";

const router = express.Router();

router.get("/", isAuthenticated, fetchProfile);
router.patch(
  "/",
  isAuthenticated,
  upload.single("image"),
  validate(updateProfileSchema),
  updateProfile,
);

export default router;
