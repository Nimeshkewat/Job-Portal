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

const router = express.Router();

router.use(isAuthenticated, isAdmin);

//* ADMIN DASHBOARD
router.get("/dashboard", getDashboard);

//* USER MANAGEMENT
router.get("/users", listUsers);
router.get("/users/:userId", getUserDetails);
router.patch("/users/block/:userId", blockUser);
router.patch("/users/unblock/:userId", unblockUser);

//* COMPANY MANAGEMENT
router.get("/companies", listCompanies);
router.get("/companies/:id", companyDetails);
router.patch("/companies/:id/approve", approveCompany);
router.patch("/companies/:id/reject", rejectCompany);

//* JOB MANAGEMENT
router.get("/jobs", listJobs);
router.get("/jobs/:id", jobDetails);
router.delete("/jobs/:id", deleteJob);

export default router;
