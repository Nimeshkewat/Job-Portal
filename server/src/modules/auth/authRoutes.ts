import express from "express";
import { login, register } from "./authController.js";
import validate from "../../middleware/validate.js";
import { loginSchema, registerSchema } from "./authSchema.js";

const router = express.Router();

router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login);

export default router;
