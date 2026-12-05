import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);
const CART_KEY = "mealwitch_cart";
const FREE_DELIVERY_THRESHOLD = 500;
const FLAT_DELIVERY_FEE = 49;

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  }, [items]);

  const addToCart = (food) => {
    setItems((prev) => {
      const existing = prev.find((entry) => entry._id === food._id);
      if (existing) {
        return prev.map((entry) =>
          entry._id === food._id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { ...food, quantity: 1 }];
    });
  };

  const updateQuantity = (foodId, nextQuantity) => {
    if (nextQuantity <= 0) {
      removeFromCart(foodId);
      return;
    }
    setItems((prev) =>
      prev.map((entry) =>
        entry._id === foodId ? { ...entry, quantity: nextQuantity } : entry
      )
    );
  };

  const removeFromCart = (foodId) => {
    setItems((prev) => prev.filter((entry) => entry._id !== foodId));
  };

  const clearCart = () => {
    setItems([]);
  };

  const totals = useMemo(() => {
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = Number(
      items.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)
    );
    const deliveryFee =
      subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : FLAT_DELIVERY_FEE;
    const total = Number((subtotal + deliveryFee).toFixed(2));
    return { itemCount, subtotal, deliveryFee, total };
  }, [items]);

  const value = {
    items,
    ...totals,
    freeDeliveryThreshold: FREE_DELIVERY_THRESHOLD,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside a CartProvider");
  }
  return context;
}
