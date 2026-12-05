import { useCallback, useEffect, useState } from "react";
import { Plus } from "lucide-react";
import {
  createFoodApi,
  deleteFoodApi,
  fetchFoodsApi,
  updateFoodApi,
} from "../api/foodApi";
import { fetchAllOrdersApi, updateOrderStatusApi } from "../api/orderApi";
import AdminFoodTable from "../components/admin/AdminFoodTable";
import AdminOrdersTable from "../components/admin/AdminOrdersTable";
import FoodFormModal from "../components/admin/FoodFormModal";
import Spinner from "../components/common/Spinner";
import { formatPrice } from "../utils/currency";

export default function SellerDashboardPage() {
  const [activeTab, setActiveTab] = useState("menu");
  const [foods, setFoods] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState({ type: "", message: "" });
  const [modalOpen, setModalOpen] = useState(false);
  const [editingFood, setEditingFood] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const loadDashboardData = useCallback(async () => {
    setLoading(true);
    try {
      const [foodData, orderData] = await Promise.all([
        fetchFoodsApi({ includeUnavailable: "true" }),
        fetchAllOrdersApi(),
      ]);
      setFoods(foodData.foods || []);
      setOrders(orderData.orders || []);
    } catch (err) {
      setFeedback({
        type: "error",
        message: err.response?.data?.message || "Failed to load admin data.",
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboardData();
  }, [loadDashboardData]);

  const handleOpenCreate = () => {
    setEditingFood(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (food) => {
    setEditingFood(food);
    setModalOpen(true);
  };

  const handleSaveFood = async (formData) => {
    setSubmitting(true);
    setFeedback({ type: "", message: "" });
    try {
      if (editingFood) {
        const res = await updateFoodApi(editingFood._id, formData);
        setFoods((prev) =>
          prev.map((item) => (item._id === editingFood._id ? res.food : item))
        );
        setFeedback({ type: "success", message: "Dish updated successfully." });
      } else {
        const res = await createFoodApi(formData);
        setFoods((prev) => [res.food, ...prev]);
        setFeedback({ type: "success", message: "New dish added to menu." });
      }
      setModalOpen(false);
    } catch (err) {
      setFeedback({
        type: "error",
        message: err.response?.data?.message || "Could not save dish.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteFood = async (id) => {
    try {
      await deleteFoodApi(id);
      setFoods((prev) => prev.filter((item) => item._id !== id));
      setFeedback({ type: "success", message: "Dish removed from menu." });
    } catch (err) {
      setFeedback({
        type: "error",
        message: err.response?.data?.message || "Failed to delete dish.",
      });
    }
  };

  const handleToggleAvailability = async (food) => {
    try {
      const formData = new FormData();
      formData.append("isAvailable", String(!food.isAvailable));
      const res = await updateFoodApi(food._id, formData);
      setFoods((prev) =>
        prev.map((item) => (item._id === food._id ? res.food : item))
      );
    } catch (err) {
      setFeedback({
        type: "error",
        message: err.response?.data?.message || "Failed to update availability.",
      });
    }
  };

  const handleOrderStatusChange = async (orderId, nextStatus) => {
    try {
      const res = await updateOrderStatusApi(orderId, nextStatus);
      setOrders((prev) =>
        prev.map((order) => (order._id === orderId ? res.order : order))
      );
      setFeedback({
        type: "success",
        message: `Order updated to ${nextStatus}.`,
      });
    } catch (err) {
      setFeedback({
        type: "error",
        message: err.response?.data?.message || "Failed to update order status.",
      });
    }
  };

  const totalRevenue = orders
    .filter((o) => o.status !== "Cancelled")
    .reduce((sum, o) => sum + Number(o.totalAmount || 0), 0);

  const activeOrdersCount = orders.filter(
    (o) => o.status !== "Delivered" && o.status !== "Cancelled"
  ).length;

  if (loading) return <Spinner label="Loading Seller Dashboard..." />;

  return (
    <div>
      <div className="admin-header-bar">
        <div>
          <h1 style={{ fontFamily: "Playfair Display, Georgia, serif", margin: 0 }}>
            Seller Dashboard
          </h1>
          <p style={{ margin: "4px 0 0", color: "var(--text-muted)" }}>
            Add new dishes, toggle menu availability, and manage incoming customer orders.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-admin"
          onClick={handleOpenCreate}
        >
          <Plus size={18} />
          <span>Add New Dish</span>
        </button>
      </div>

      {feedback.message && (
        <div
          className={`alert ${
            feedback.type === "error" ? "alert-error" : "alert-success"
          }`}
        >
          {feedback.message}
        </div>
      )}

      <div className="stats-strip">
        <div className="stat-tile">
          <span>Menu Dishes</span>
          <strong>{foods.length}</strong>
        </div>
        <div className="stat-tile">
          <span>Total Orders</span>
          <strong>{orders.length}</strong>
        </div>
        <div className="stat-tile">
          <span>Active Kitchen Orders</span>
          <strong>{activeOrdersCount}</strong>
        </div>
        <div className="stat-tile">
          <span>Gross Revenue</span>
          <strong>{formatPrice(totalRevenue)}</strong>
        </div>
      </div>

      <div className="tab-bar">
        <button
          type="button"
          className={`btn ${activeTab === "menu" ? "btn-admin" : "btn-secondary"}`}
          onClick={() => setActiveTab("menu")}
        >
          Manage Menu ({foods.length})
        </button>
        <button
          type="button"
          className={`btn ${activeTab === "orders" ? "btn-admin" : "btn-secondary"}`}
          onClick={() => setActiveTab("orders")}
        >
          Customer Orders ({orders.length})
        </button>
      </div>

      <div className="panel-card">
        {activeTab === "menu" ? (
          <AdminFoodTable
            foods={foods}
            onEdit={handleOpenEdit}
            onDelete={handleDeleteFood}
            onToggleAvailability={handleToggleAvailability}
          />
        ) : (
          <AdminOrdersTable
            orders={orders}
            onStatusChange={handleOrderStatusChange}
          />
        )}
      </div>

      <FoodFormModal
        isOpen={modalOpen}
        initialFood={editingFood}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSaveFood}
        submitting={submitting}
      />
    </div>
  );
}
