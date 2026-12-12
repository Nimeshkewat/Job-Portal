import express from "express";
import isAuthenticated from "../../middleware/isAuthenticated.js";
import isRecruiter from "../../middleware/isRecruiter.js";
import validate from "../../middleware/validate.js";
import {
  deleteJob,
  fetchJob,
  fetchJobs,
  fetchRecruiterJobs,
  postJob,
  updateJob,
} from "./jobController.js";
import { postJobSchema } from "./jobSchema.js";

const router = express.Router();

router.post("/", isAuthenticated, isRecruiter, validate(postJobSchema), postJob);
router.patch("/:jobId", isAuthenticated, isRecruiter, validate(postJobSchema), updateJob);
router.delete("/:jobId", isAuthenticated, isRecruiter, deleteJob);

router.get("/mine", isAuthenticated, isRecruiter, fetchRecruiterJobs);
router.get("/", fetchJobs);
router.get("/:jobId", fetchJob);

export default router;
