import User from "../models/User.js";
import { USER_ROLES } from "../constants/roles.js";
import generateToken from "../utils/generateToken.js";

const buildAuthResponse = (user) => ({
  token: generateToken(user),
  user: {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    phone: user.phone,
    address: user.address,
    restaurantName: user.restaurantName,
  },
});

/**
 * Shared credential verifier that enforces the expected portal role.
 */
const authenticateForRole = async (email, password, expectedRole, roleMismatchMsg, res) => {
  if (!email || !password) {
    res.status(400);
    throw new Error("Email and password are required.");
  }

  const user = await User.findOne({ email: email.toLowerCase().trim() }).select("+password");
  if (!user || !(await user.comparePassword(password))) {
    res.status(401);
    throw new Error("Invalid email or password.");
  }

  if (user.role !== expectedRole) {
    res.status(403);
    throw new Error(roleMismatchMsg);
  }

  return buildAuthResponse(user);
};

/**
 * POST /api/auth/register
 * Registers a new customer account.
 */
export const registerUser = async (req, res, next) => {
  try {
    const { name, email, password, phone = "", address = "" } = req.body;
    if (!name || !email || !password) {
      res.status(400);
      throw new Error("Name, email, and password are required.");
    }

    if (!String(email).includes("@")) {
      res.status(400);
      throw new Error("Email must contain an @ symbol.");
    }

    const existing = await User.findOne({ email: email.toLowerCase().trim() });
    if (existing) {
      res.status(409);
      throw new Error("An account with this email already exists.");
    }

    const user = await User.create({
      name,
      email,
      password,
      phone,
      address,
      role: USER_ROLES.USER,
    });

    res.status(201).json({
      success: true,
      message: "Customer account created successfully.",
      ...buildAuthResponse(user),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/auth/admin/register
 * Registers a new seller / restaurant account.
 */
export const registerSeller = async (req, res, next) => {
  try {
    const {
      name,
      email,
      password,
      phone = "",
      address = "",
      restaurantName = "",
    } = req.body;

    if (!name || !email || !password || !restaurantName) {
      res.status(400);
      throw new Error("Name, restaurant name, email, and password are required.");
    }

    if (!String(email).includes("@")) {
      res.status(400);
      throw new Error("Email must contain an @ symbol.");
    }

    const existing = await User.findOne({ email: email.toLowerCase().trim() });
    if (existing) {
      res.status(409);
      throw new Error("An account with this email already exists.");
    }

    const user = await User.create({
      name,
      email,
      password,
      phone,
      address,
      restaurantName,
      role: USER_ROLES.ADMIN,
    });

    res.status(201).json({
      success: true,
      message: "Seller account created successfully.",
      ...buildAuthResponse(user),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/auth/login
 * Authenticates a customer through the Customer portal.
 */
export const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const payload = await authenticateForRole(
      email,
      password,
      USER_ROLES.USER,
      "This account belongs to a seller. Please use the Seller portal to sign in.",
      res
    );

    res.json({
      success: true,
      message: "Logged in as customer.",
      ...payload,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/auth/admin/login
 * Authenticates a seller through the Seller portal.
 */
export const loginAdmin = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const payload = await authenticateForRole(
      email,
      password,
      USER_ROLES.ADMIN,
      "This account is registered as a customer. Please use the Customer portal.",
      res
    );

    res.json({
      success: true,
      message: "Logged in as seller.",
      ...payload,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/auth/me
 * Returns the profile of the currently authenticated user.
 */
export const getCurrentUser = async (req, res) => {
  res.json({
    success: true,
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role,
      phone: req.user.phone,
      address: req.user.address,
      restaurantName: req.user.restaurantName,
    },
  });
};
