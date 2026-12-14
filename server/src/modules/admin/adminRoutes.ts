import express from "express";
import isAuthenticated from "../../middleware/isAuthenticated.js";
import isAdmin from "../../middleware/isAdmin.js";
import { blockUser, getUserDetails, listUsers, unblockUser } from "./userController.js";

const router = express.Router();

router.use(isAuthenticated, isAdmin);

//* USER MANAGEMENT
router.get("/users", listUsers);
router.get("/users/:userId", getUserDetails);
router.patch("/users/block/:userId", blockUser);
router.patch("/users/unblock/:userId", unblockUser);

export default router;
