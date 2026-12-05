import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { createOrderApi } from "../api/orderApi";
import CartItemRow from "../components/cart/CartItemRow";
import CartSummary from "../components/cart/CartSummary";
import { formatPrice } from "../utils/currency";

export default function CartPage() {
  const { user, isAuthenticated, isCustomer } = useAuth();
  const {
    items,
    subtotal,
    deliveryFee,
    total,
    freeDeliveryThreshold,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();
  const navigate = useNavigate();

  const [deliveryAddress, setDeliveryAddress] = useState(user?.address || "");
  const [contactPhone, setContactPhone] = useState(user?.phone || "");
  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleCheckout = async (e) => {
    e.preventDefault();
    setError("");

    if (!isAuthenticated) {
      navigate("/login", { state: { from: { pathname: "/cart" } } });
      return;
    }

    if (!isCustomer) {
      setError("Please sign in with a Customer account to place orders.");
      return;
    }

    setSubmitting(true);
    try {
      await createOrderApi({
        items: items.map((item) => ({
          foodItemId: item._id,
          quantity: item.quantity,
        })),
        deliveryAddress,
        contactPhone,
        paymentMethod,
        notes,
      });
      clearCart();
      navigate("/orders", { state: { orderSuccess: true } });
    } catch (err) {
      setError(err.response?.data?.message || "Could not place order.");
    } finally {
      setSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="panel-card center-state">
        <ShoppingBag size={42} style={{ marginBottom: 10 }} />
        <h2>Your cart is empty</h2>
        <p>Browse our freshly prepared menu and add your favorite dishes.</p>
        <Link to="/menu" className="btn btn-primary" style={{ marginTop: 10 }}>
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 style={{ fontFamily: "Playfair Display, Georgia, serif", marginTop: 0 }}>
        Your Order Cart
      </h1>

      <div className="cart-layout">
        <div className="panel-card">
          {items.map((item) => (
            <CartItemRow
              key={item._id}
              item={item}
              onUpdateQuantity={updateQuantity}
              onRemove={removeFromCart}
            />
          ))}
        </div>

        <aside className="panel-card">
          <h2 style={{ marginTop: 0, fontSize: "1.25rem" }}>Order Summary</h2>

          <CartSummary
            subtotal={subtotal}
            deliveryFee={deliveryFee}
            total={total}
            freeDeliveryThreshold={freeDeliveryThreshold}
          />

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleCheckout}>
            <div className="form-group">
              <label htmlFor="checkout-address">Delivery Address</label>
              <input
                id="checkout-address"
                className="form-control"
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                required
                placeholder="Street, Apartment, Campus Building..."
              />
            </div>

            <div className="form-group">
              <label htmlFor="checkout-phone">Contact Phone</label>
              <input
                id="checkout-phone"
                className="form-control"
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                required
                placeholder="555-0199"
              />
            </div>

            <div className="form-group">
              <label htmlFor="checkout-payment">Payment Method</label>
              <select
                id="checkout-payment"
                className="form-control"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
              >
                <option value="Cash on Delivery">Cash on Delivery</option>
                <option value="Card (Demo)">Card (Demo)</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="checkout-notes">Kitchen Notes (optional)</label>
              <input
                id="checkout-notes"
                className="form-control"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="No onions, extra sauce..."
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: "100%" }}
              disabled={submitting}
            >
              {!isAuthenticated
                ? "Login as Customer to Checkout"
                : submitting
                ? "Placing Order..."
                : `Place Order (${formatPrice(total)})`}
            </button>
          </form>
        </aside>
      </div>
    </div>
  );
}
