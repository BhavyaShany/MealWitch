import mongoose from "mongoose";
import { FOOD_CATEGORIES } from "../constants/roles.js";

const foodItemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Food item name is required"],
      trim: true,
      maxlength: [100, "Name cannot exceed 100 characters"],
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      maxlength: [400, "Description cannot exceed 400 characters"],
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "Price must be a positive value"],
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: FOOD_CATEGORIES,
    },
    imageUrl: {
      type: String,
      default: "",
    },
    isVegetarian: {
      type: Boolean,
      default: false,
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
    preparationTime: {
      type: Number,
      default: 20,
      min: [1, "Preparation time must be at least 1 minute"],
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  { timestamps: true }
);

const FoodItem = mongoose.model("FoodItem", foodItemSchema);
export default FoodItem;
