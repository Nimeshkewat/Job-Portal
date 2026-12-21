import express from "express";
import isAuthenticated from "../../middleware/isAuthenticated.js";
import isRecruiter from "../../middleware/isRecruiter.js";
import {
  applyJob,
  fetchApplicants,
  fetchAppliedJobs,
  fetchCompanyApplications,
  fetchJobApplicationStatus,
  updateApplicationStatus,
} from "./applicationController.js";
import { mutationLimiter } from "../../middleware/rateLimiters.js";

const router = express.Router();

router.post("/:jobId", isAuthenticated, mutationLimiter, applyJob);
router.get("/", isAuthenticated, fetchAppliedJobs);
router.get("/company/applications", isAuthenticated, isRecruiter, fetchCompanyApplications);
router.get("/:jobId/status", isAuthenticated, fetchJobApplicationStatus);
router.get("/:jobId/applicants", isAuthenticated, isRecruiter, fetchApplicants);
router.patch(
  "/:applicationId/status",
  isAuthenticated,
  mutationLimiter,
  isRecruiter,
  updateApplicationStatus,
);

export default router;
