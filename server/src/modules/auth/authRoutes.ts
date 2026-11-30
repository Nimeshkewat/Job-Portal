import express from "express";
import { register } from "./authController.js";
import validate from "../../middleware/validate.js";
import { registerSchema } from "./authSchema.js";

const router = express.Router();

router.post("/auth/register", validate(registerSchema), register);

export default router;
