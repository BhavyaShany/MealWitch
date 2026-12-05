import "dotenv/config";
import mongoose from "mongoose";
import connectDB from "../database/db.js";
import FoodItem from "../models/FoodItem.js";

const SAMPLE_FOODS = [
  {
    name: "Truffle Wild Mushroom Flatbread",
    description:
      "Wood-fired artisan crust topped with roasted cremini mushrooms, mozzarella, caramelized onions, and truffle drizzle.",
    price: 449,
    category: "Pizzas",
    imageUrl:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
    isVegetarian: true,
    preparationTime: 18,
  },
  {
    name: "Smoky Maple Smash Burger",
    description:
      "Double seared beef patties, aged cheddar, crispy shallots, pickles, and house smoky maple aioli on toasted brioche.",
    price: 399,
    category: "Burgers",
    imageUrl:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
    isVegetarian: false,
    preparationTime: 15,
  },
  {
    name: "Crispy Herb Halloumi Bites",
    description:
      "Golden panko-crusted halloumi sticks served with roasted red pepper harissa dip and fresh lemon.",
    price: 279,
    category: "Starters",
    imageUrl:
      "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=800&q=80",
    isVegetarian: true,
    preparationTime: 12,
  },
  {
    name: "Charred Citrus Herb Chicken Bowl",
    description:
      "Grilled marinated chicken breast over garlic herb rice, charred corn, pickled red onions, and avocado crema.",
    price: 429,
    category: "Mains",
    imageUrl:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
    isVegetarian: false,
    preparationTime: 22,
  },
  {
    name: "Spiced Paneer Tikka Wrap",
    description:
      "Char-grilled paneer cubes tossed with bell peppers, mint yogurt chutney, and crunchy slaw in warm paratha.",
    price: 249,
    category: "Mains",
    imageUrl:
      "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80",
    isVegetarian: true,
    preparationTime: 16,
  },
  {
    name: "Classic Margherita Basil Pizza",
    description:
      "San Marzano tomato sauce, fior di latte mozzarella, cold-pressed olive oil, and fresh sweet basil leaves.",
    price: 349,
    category: "Pizzas",
    imageUrl:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80",
    isVegetarian: true,
    preparationTime: 16,
  },
  {
    name: "Dark Chocolate Lava Tart",
    description:
      "Warm Belgian dark chocolate cake with a molten ganache center, paired with vanilla bean whipped cream.",
    price: 199,
    category: "Desserts",
    imageUrl:
      "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=800&q=80",
    isVegetarian: true,
    preparationTime: 10,
  },
  {
    name: "Iced Matcha Oat Latte",
    description:
      "Ceremonial grade Japanese matcha whisked over creamy oat milk and lightly sweetened with vanilla syrup.",
    price: 179,
    category: "Beverages",
    imageUrl:
      "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=800&q=80",
    isVegetarian: true,
    preparationTime: 5,
  },
];

const seedDatabase = async () => {
  try {
    await connectDB();

    const existingCount = await FoodItem.countDocuments();
    if (existingCount === 0) {
      await FoodItem.insertMany(SAMPLE_FOODS);
      console.log(`Seeded ${SAMPLE_FOODS.length} sample food items (no accounts).`);
    } else {
      console.log(`Food catalog already contains ${existingCount} items.`);
    }
  } catch (error) {
    console.error("Seed error:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

seedDatabase();
