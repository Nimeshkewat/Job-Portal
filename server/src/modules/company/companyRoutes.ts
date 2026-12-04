import express from "express";
import isAuthenticated from "../../middleware/isAuthenticated.js";
import validate from "../../middleware/validate.js";
import { registerCompanySchema } from "./companySchema.js";
import { registerCompany } from "./companyController.js";
import isRecruiter from "../../middleware/isRecruiter.js";

const router = express.Router();

router.post("/", isAuthenticated, isRecruiter, validate(registerCompanySchema), registerCompany);

export default router;
