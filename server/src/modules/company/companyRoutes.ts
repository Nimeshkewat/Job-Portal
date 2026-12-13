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

const router = express.Router();

router.post("/", isAuthenticated, isRecruiter, validate(registerCompanySchema), registerCompany);
router.get("/", isAuthenticated, isRecruiter, fetchCompany);
router.patch(
  "/",
  isAuthenticated,
  isRecruiter,
  upload.single("logo"),
  validate(updateCompanySchema),
  updateCompany,
);
router.delete("/", isAuthenticated, isRecruiter, deleteCompany);

export default router;
