import { Edit2, Trash2 } from "lucide-react";
import { formatPrice } from "../../utils/currency";
import { resolveImageUrl } from "../../utils/media";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=300&q=80";

export default function AdminFoodTable({
  foods,
  onEdit,
  onDelete,
  onToggleAvailability,
}) {
  if (foods.length === 0) {
    return (
      <div className="center-state">
        <p>No dishes added yet. Click &ldquo;Add New Dish&rdquo; to build your menu.</p>
      </div>
    );
  }

  return (
    <div className="table-scroll">
      <table className="data-table">
        <thead>
          <tr>
            <th>Dish</th>
            <th>Category</th>
            <th>Price</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {foods.map((food) => (
            <tr key={food._id}>
              <td>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <img
                    src={resolveImageUrl(food.imageUrl, FALLBACK_IMAGE)}
                    alt={food.name}
                    className="table-thumb"
                  />
                  <div>
                    <strong>{food.name}</strong>
                    <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                      {food.isVegetarian ? "Vegetarian" : "Standard"} ·{" "}
                      {food.preparationTime} mins
                    </div>
                  </div>
                </div>
              </td>
              <td>{food.category}</td>
              <td>{formatPrice(food.price)}</td>
              <td>
                <button
                  type="button"
                  className={`status-badge ${
                    food.isAvailable ? "status-delivered" : "status-cancelled"
                  }`}
                  style={{ border: "none", cursor: "pointer" }}
                  onClick={() => onToggleAvailability(food)}
                  title="Click to toggle availability"
                >
                  {food.isAvailable ? "Available" : "Hidden"}
                </button>
              </td>
              <td>
                <div style={{ display: "flex", gap: 8 }}>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => onEdit(food)}
                  >
                    <Edit2 size={14} />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => onDelete(food._id)}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
