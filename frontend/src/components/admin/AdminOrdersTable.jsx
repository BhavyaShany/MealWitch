import { formatPrice } from "../../utils/currency";

const ORDER_STATUSES = [
  "Pending",
  "Preparing",
  "Out for Delivery",
  "Delivered",
  "Cancelled",
];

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

export default function AdminOrdersTable({ orders, onStatusChange }) {
  if (orders.length === 0) {
    return (
      <div className="center-state">
        <p>No customer orders have been placed yet.</p>
      </div>
    );
  }

  return (
    <div className="table-scroll">
      <table className="data-table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Items</th>
            <th>Total</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order._id}>
              <td>
                <strong>#{order._id.slice(-6).toUpperCase()}</strong>
                <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                  {new Date(order.createdAt).toLocaleString()}
                </div>
              </td>
              <td>
                <div>{order.user?.name || "Customer"}</div>
                <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                  {order.deliveryAddress} · {order.contactPhone}
                </div>
              </td>
              <td>
                {order.items.map((item, idx) => (
                  <div key={`${order._id}-${idx}`} style={{ fontSize: "0.86rem" }}>
                    {item.quantity}x {item.name}
                  </div>
                ))}
              </td>
              <td>
                <strong>{formatPrice(order.totalAmount)}</strong>
                <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                  {order.paymentMethod}
                </div>
              </td>
              <td>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span className={`status-badge ${getStatusClass(order.status)}`}>
                    {order.status}
                  </span>
                  <select
                    aria-label={`Update status for order ${order._id}`}
                    className="form-control"
                    style={{ width: "auto", padding: "6px 8px", fontSize: "0.84rem" }}
                    value={order.status}
                    onChange={(e) => onStatusChange(order._id, e.target.value)}
                  >
                    {ORDER_STATUSES.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
