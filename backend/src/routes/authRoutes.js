import express from "express";
import {
  registerUser,
  registerSeller,
  loginUser,
  loginAdmin,
  getCurrentUser,
} from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/admin/register", registerSeller);
router.post("/admin/login", loginAdmin);
router.get("/me", protect, getCurrentUser);

export default router;
