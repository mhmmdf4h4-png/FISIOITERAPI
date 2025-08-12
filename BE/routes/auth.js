// routes/auth.js (ESM)

import express from "express";
import { registerUser, loginUser, getAllUsers } from "../controller/authController.js";
import { verifyToken, isAdmin } from "../middleware/middleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/", verifyToken, isAdmin, getAllUsers);

export default router;
