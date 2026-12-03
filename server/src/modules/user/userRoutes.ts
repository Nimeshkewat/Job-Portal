import express from "express";
import isAuthenticated from "../../middleware/isAuthenticated.js";
import { fetchProfile } from "./userController.js";

const router = express.Router();

router.get("/", isAuthenticated, fetchProfile);

export default router;
