import express from "express";
import isAuthenticated from "../../middleware/isAuthenticated.js";
import validate from "../../middleware/validate.js";
import { registerCompanySchema, updateCompanySchema } from "./companySchema.js";
import {
  deleteCompany,
  fetchCompany,
  registerCompany,
  updateCompany,
} from "./companyController.js";
import isRecruiter from "../../middleware/isRecruiter.js";
import upload from "../../middleware/multer.js";
import { mutationLimiter, uploadLimiter } from "../../middleware/rateLimiters.js";

const router = express.Router();

router.post(
  "/",
  isAuthenticated,
  mutationLimiter,
  isRecruiter,
  validate(registerCompanySchema),
  registerCompany,
);
router.get("/", isAuthenticated, isRecruiter, fetchCompany);
router.patch(
  "/",
  isAuthenticated,
  mutationLimiter,
  isRecruiter,
  uploadLimiter,
  upload.single("logo"),
  validate(updateCompanySchema),
  updateCompany,
);
router.delete("/", isAuthenticated, mutationLimiter, isRecruiter, deleteCompany);

export default router;
