import express from "express";
import isAuthenticated from "../../middleware/isAuthenticated.js";
import isRecruiter from "../../middleware/isRecruiter.js";
import { applyJob, fetchApplicants, fetchAppliedJobs } from "./applicationController.js";

const router = express.Router();

router.post("/:jobId", isAuthenticated, applyJob);
router.get("/", isAuthenticated, fetchAppliedJobs);
router.get("/:jobId/applicants", isAuthenticated, isRecruiter, fetchApplicants);

export default router;
