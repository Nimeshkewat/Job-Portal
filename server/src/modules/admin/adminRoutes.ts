import express from "express";
import isAuthenticated from "../../middleware/isAuthenticated.js";
import isAdmin from "../../middleware/isAdmin.js";
import { blockUser, getUserDetails, listUsers, unblockUser } from "./userController.js";
import {
  approveCompany,
  companyDetails,
  listCompanies,
  rejectCompany,
} from "./companyController.js";
import { getDashboard } from "./dashboardController.js";
import { deleteJob, jobDetails, listJobs } from "./jobController.js";
import { mutationLimiter } from "../../middleware/rateLimiters.js";

const router = express.Router();

router.use(isAuthenticated, isAdmin);

//* ADMIN DASHBOARD
router.get("/dashboard", getDashboard);

//* USER MANAGEMENT
router.get("/users", listUsers);
router.get("/users/:userId", getUserDetails);
router.patch("/users/block/:userId", mutationLimiter, blockUser);
router.patch("/users/unblock/:userId", mutationLimiter, unblockUser);

//* COMPANY MANAGEMENT
router.get("/company", listCompanies);
router.get("/company/:id", companyDetails);
router.patch("/company/:id/approve", mutationLimiter, approveCompany);
router.patch("/company/:id/reject", mutationLimiter, rejectCompany);

//* JOB MANAGEMENT
router.get("/jobs", listJobs);
router.get("/jobs/:id", jobDetails);
router.delete("/jobs/:id", mutationLimiter, deleteJob);

export default router;
