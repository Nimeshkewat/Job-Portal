import express from "express";
import isAuthenticated from "../../middleware/isAuthenticated.js";
import { applyJob, fetchAppliedJobs } from "./applicationController.js";

const router = express.Router();

router.post("/:jobId", isAuthenticated, applyJob);
router.get("/", isAuthenticated, fetchAppliedJobs);

export default router;
