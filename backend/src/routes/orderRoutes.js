import express from "express";
import {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
} from "../controllers/orderController.js";
import { protect, authorizeRoles } from "../middleware/authMiddleware.js";
import { USER_ROLES } from "../constants/roles.js";

const router = express.Router();

router.post("/", protect, authorizeRoles(USER_ROLES.USER), createOrder);
router.get("/my-orders", protect, authorizeRoles(USER_ROLES.USER), getMyOrders);
router.get("/", protect, authorizeRoles(USER_ROLES.ADMIN), getAllOrders);
router.patch("/:id/status", protect, authorizeRoles(USER_ROLES.ADMIN), updateOrderStatus);

export default router;
