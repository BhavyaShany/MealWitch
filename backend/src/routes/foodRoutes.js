import express from "express";
import {
  getFoods,
  getFoodById,
  createFood,
  updateFood,
  deleteFood,
} from "../controllers/foodController.js";
import { protect, authorizeRoles } from "../middleware/authMiddleware.js";
import { uploadFoodImage } from "../middleware/uploadMiddleware.js";
import { USER_ROLES } from "../constants/roles.js";

const router = express.Router();

router.get("/", getFoods);
router.get("/:id", getFoodById);
router.post(
  "/",
  protect,
  authorizeRoles(USER_ROLES.ADMIN),
  uploadFoodImage.single("image"),
  createFood
);
router.put(
  "/:id",
  protect,
  authorizeRoles(USER_ROLES.ADMIN),
  uploadFoodImage.single("image"),
  updateFood
);
router.delete("/:id", protect, authorizeRoles(USER_ROLES.ADMIN), deleteFood);

export default router;
