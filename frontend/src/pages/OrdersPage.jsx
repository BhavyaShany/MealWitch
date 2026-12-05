import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { fetchMyOrdersApi } from "../api/orderApi";
import Spinner from "../components/common/Spinner";
import { formatPrice } from "../utils/currency";

const getStatusClass = (status) => {
  switch (status) {
    case "Delivered":
      return "status-delivered";
    case "Cancelled":
      return "status-cancelled";
    case "Preparing":
    case "Out for Delivery":
      return "status-preparing";
    default:
      return "status-pending";
  }
};

export default function OrdersPage() {
  const location = useLocation();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const data = await fetchMyOrdersApi();
        setOrders(data.orders || []);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load your orders.");
      } finally {
        setLoading(false);
      }
    };
    loadOrders();
  }, []);

  if (loading) return <Spinner label="Loading your order history..." />;

  return (
    <div>
      <h1 style={{ fontFamily: "Playfair Display, Georgia, serif", marginTop: 0 }}>
        My Orders
      </h1>

      {location.state?.orderSuccess && (
        <div className="alert alert-success">
          Your order has been placed! Our kitchen is reviewing it now.
        </div>
      )}

      {error && <div className="alert alert-error">{error}</div>}

      {orders.length === 0 ? (
        <div className="panel-card center-state">
          <h3>No orders placed yet</h3>
          <p>Once you check out from your cart, your order tracking appears here.</p>
          <Link to="/menu" className="btn btn-primary" style={{ marginTop: 10 }}>
            Explore Menu
          </Link>
        </div>
      ) : (
        <div style={{ display: "grid", gap: 16 }}>
          {orders.map((order) => (
            <article key={order._id} className="panel-card">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 10,
                  paddingBottom: 12,
                  borderBottom: "1px solid var(--border)",
                }}
              >
                <div>
                  <strong>Order #{order._id.slice(-6).toUpperCase()}</strong>
                  <div style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>
                    {new Date(order.createdAt).toLocaleString()} · {order.paymentMethod}
                  </div>
                </div>
                <span className={`status-badge ${getStatusClass(order.status)}`}>
                  {order.status}
                </span>
              </div>

              <div style={{ padding: "12px 0" }}>
                {order.items.map((item, idx) => (
                  <div
                    key={`${order._id}-${idx}`}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: 6,
                      fontSize: "0.94rem",
                    }}
                  >
                    <span>
                      {item.quantity}x {item.name}
                    </span>
                    <span>{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              <div
                style={{
                  borderTop: "1px solid var(--border)",
                  paddingTop: 12,
                  fontSize: "0.9rem",
                }}
              >
                <div className="summary-line">
                  <span>Item total</span>
                  <span>{formatPrice(order.subtotal)}</span>
                </div>
                <div className="summary-line">
                  <span>Delivery fee</span>
                  <span>
                    {order.deliveryFee === 0
                      ? "FREE"
                      : formatPrice(order.deliveryFee)}
                  </span>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: 10,
                  paddingTop: 12,
                  borderTop: "1px solid var(--border)",
                  fontSize: "0.9rem",
                }}
              >
                <span style={{ color: "var(--text-muted)" }}>
                  Deliver to: {order.deliveryAddress}
                </span>
                <strong>Total: {formatPrice(order.totalAmount)}</strong>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
