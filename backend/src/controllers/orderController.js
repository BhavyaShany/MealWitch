import FoodItem from "../models/FoodItem.js";
import Order from "../models/Order.js";
import { ORDER_STATUSES } from "../constants/roles.js";

const FREE_DELIVERY_THRESHOLD = 500;
const FLAT_DELIVERY_FEE = 49;

/**
 * POST /api/orders
 * Customer places a new order using server-verified food prices.
 */
export const createOrder = async (req, res, next) => {
  try {
    const { items, deliveryAddress, contactPhone, paymentMethod = "Cash on Delivery", notes = "" } =
      req.body;

    if (!Array.isArray(items) || items.length === 0) {
      res.status(400);
      throw new Error("Your cart is empty.");
    }

    if (!deliveryAddress || !contactPhone) {
      res.status(400);
      throw new Error("Delivery address and contact phone are required.");
    }

    const foodIds = items.map((entry) => entry.foodItemId);
    const dbFoods = await FoodItem.find({ _id: { $in: foodIds } });
    const foodMap = new Map(dbFoods.map((item) => [item._id.toString(), item]));

    const verifiedItems = [];
    let subtotal = 0;

    for (const entry of items) {
      const food = foodMap.get(entry.foodItemId);
      if (!food) {
        res.status(404);
        throw new Error("One or more items in your cart no longer exist.");
      }
      if (!food.isAvailable) {
        res.status(400);
        throw new Error(`${food.name} is currently unavailable.`);
      }

      const quantity = Math.max(1, Number(entry.quantity) || 1);
      subtotal += food.price * quantity;
      verifiedItems.push({
        foodItem: food._id,
        name: food.name,
        price: food.price,
        quantity,
        imageUrl: food.imageUrl,
      });
    }

    const roundedSubtotal = Number(subtotal.toFixed(2));
    const deliveryFee = roundedSubtotal >= FREE_DELIVERY_THRESHOLD ? 0 : FLAT_DELIVERY_FEE;
    const totalAmount = Number((roundedSubtotal + deliveryFee).toFixed(2));

    const order = await Order.create({
      user: req.user._id,
      items: verifiedItems,
      subtotal: roundedSubtotal,
      deliveryFee,
      totalAmount,
      deliveryAddress,
      contactPhone,
      paymentMethod,
      notes,
    });

    res.status(201).json({
      success: true,
      message: "Order placed successfully.",
      order,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/orders/my-orders
 * Returns orders placed by the logged-in customer.
 */
export const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({
      success: true,
      orders,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/orders
 * Admin/Seller views all incoming customer orders.
 */
export const getAllOrders = async (req, res, next) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      statuses: ORDER_STATUSES,
      orders,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * PATCH /api/orders/:id/status
 * Admin/Seller updates the fulfillment status of an order.
 */
export const updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!ORDER_STATUSES.includes(status)) {
      res.status(400);
      throw new Error(`Invalid status. Allowed values: ${ORDER_STATUSES.join(", ")}`);
    }

    const order = await Order.findById(req.params.id).populate("user", "name email");
    if (!order) {
      res.status(404);
      throw new Error("Order not found.");
    }

    order.status = status;
    await order.save();

    res.json({
      success: true,
      message: `Order status updated to ${status}.`,
      order,
    });
  } catch (error) {
    next(error);
  }
};
