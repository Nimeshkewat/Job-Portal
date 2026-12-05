import express from "express";
import isAuthenticated from "../../middleware/isAuthenticated.js";
import { applyJob } from "./applicationController.js";

const router = express.Router();

router.post("/", isAuthenticated, applyJob);

export default router;
