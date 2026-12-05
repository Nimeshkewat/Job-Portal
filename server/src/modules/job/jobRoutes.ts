import express from "express";
import isAuthenticated from "../../middleware/isAuthenticated.js";
import isRecruiter from "../../middleware/isRecruiter.js";
import validate from "../../middleware/validate.js";
import { postJob } from "./jobController.js";
import { postJobSchema } from "./jobSchema.js";

const router = express.Router();

router.post("/", isAuthenticated, isRecruiter, validate(postJobSchema), postJob);

export default router;
