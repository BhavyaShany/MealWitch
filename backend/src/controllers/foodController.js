import FoodItem from "../models/FoodItem.js";
import { FOOD_CATEGORIES } from "../constants/roles.js";

const parseBoolean = (value, fallback) => {
  if (typeof value === "boolean") return value;
  if (value === "true") return true;
  if (value === "false") return false;
  return fallback;
};

const resolveImageUrl = (req) => {
  if (req.file) {
    return `/uploads/${req.file.filename}`;
  }
  return req.body.imageUrl ? req.body.imageUrl.trim() : "";
};

/**
 * GET /api/foods
 * Lists food items with optional category, search, and availability filters.
 */
export const getFoods = async (req, res, next) => {
  try {
    const { category, search, includeUnavailable } = req.query;
    const filter = {};

    if (category && category !== "All") {
      filter.category = category;
    }

    if (includeUnavailable !== "true") {
      filter.isAvailable = true;
    }

    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), "i");
      filter.$or = [{ name: regex }, { description: regex }];
    }

    const foods = await FoodItem.find(filter)
      .sort({ createdAt: -1 })
      .populate("createdBy", "name");

    res.json({
      success: true,
      categories: FOOD_CATEGORIES,
      count: foods.length,
      foods,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/foods/:id
 * Retrieves a single food item by ID.
 */
export const getFoodById = async (req, res, next) => {
  try {
    const food = await FoodItem.findById(req.params.id);
    if (!food) {
      res.status(404);
      throw new Error("Food item not found.");
    }
    res.json({ success: true, food });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/foods
 * Admin/Seller creates a new food menu item.
 */
export const createFood = async (req, res, next) => {
  try {
    const { name, description, price, category, preparationTime, isVegetarian, isAvailable } =
      req.body;

    if (!name || !description || price === undefined || !category) {
      res.status(400);
      throw new Error("Name, description, price, and category are required.");
    }

    const food = await FoodItem.create({
      name,
      description,
      price: Number(price),
      category,
      imageUrl: resolveImageUrl(req),
      preparationTime: preparationTime ? Number(preparationTime) : 20,
      isVegetarian: parseBoolean(isVegetarian, false),
      isAvailable: parseBoolean(isAvailable, true),
      createdBy: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: "Food item added to menu.",
      food,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * PUT /api/foods/:id
 * Admin/Seller updates an existing food menu item.
 */
export const updateFood = async (req, res, next) => {
  try {
    const food = await FoodItem.findById(req.params.id);
    if (!food) {
      res.status(404);
      throw new Error("Food item not found.");
    }

    const { name, description, price, category, preparationTime, isVegetarian, isAvailable } =
      req.body;

    if (name !== undefined) food.name = name;
    if (description !== undefined) food.description = description;
    if (price !== undefined) food.price = Number(price);
    if (category !== undefined) food.category = category;
    if (preparationTime !== undefined) food.preparationTime = Number(preparationTime);
    if (isVegetarian !== undefined) food.isVegetarian = parseBoolean(isVegetarian, food.isVegetarian);
    if (isAvailable !== undefined) food.isAvailable = parseBoolean(isAvailable, food.isAvailable);

    const nextImage = resolveImageUrl(req);
    if (nextImage) {
      food.imageUrl = nextImage;
    }

    const updatedFood = await food.save();
    res.json({
      success: true,
      message: "Food item updated.",
      food: updatedFood,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/foods/:id
 * Admin/Seller removes a food item from the catalog.
 */
export const deleteFood = async (req, res, next) => {
  try {
    const food = await FoodItem.findById(req.params.id);
    if (!food) {
      res.status(404);
      throw new Error("Food item not found.");
    }

    await food.deleteOne();
    res.json({
      success: true,
      message: "Food item deleted.",
    });
  } catch (error) {
    next(error);
  }
};
