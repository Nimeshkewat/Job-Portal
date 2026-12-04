import express from "express";
import isAuthenticated from "../../middleware/isAuthenticated.js";
import validate from "../../middleware/validate.js";
import { registerCompanySchema } from "./companySchema.js";
import { fetchCompany, registerCompany } from "./companyController.js";
import isRecruiter from "../../middleware/isRecruiter.js";

const router = express.Router();

router.post("/", isAuthenticated, isRecruiter, validate(registerCompanySchema), registerCompany);
router.get("/", isAuthenticated, isRecruiter, fetchCompany);

export default router;
