import { useEffect, useState } from "react";
import { X } from "lucide-react";

const CATEGORIES = [
  "Starters",
  "Mains",
  "Pizzas",
  "Burgers",
  "Desserts",
  "Beverages",
];

const INITIAL_FORM = {
  name: "",
  description: "",
  price: "",
  category: "Mains",
  preparationTime: "20",
  imageUrl: "",
  isVegetarian: false,
  isAvailable: true,
};

export default function FoodFormModal({
  isOpen,
  initialFood,
  onClose,
  onSubmit,
  submitting,
}) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [imageFile, setImageFile] = useState(null);

  useEffect(() => {
    if (initialFood) {
      setForm({
        name: initialFood.name || "",
        description: initialFood.description || "",
        price: String(initialFood.price ?? ""),
        category: initialFood.category || "Mains",
        preparationTime: String(initialFood.preparationTime ?? 20),
        imageUrl: initialFood.imageUrl || "",
        isVegetarian: Boolean(initialFood.isVegetarian),
        isAvailable: initialFood.isAvailable !== false,
      });
    } else {
      setForm(INITIAL_FORM);
    }
    setImageFile(null);
  }, [initialFood, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", form.name.trim());
    formData.append("description", form.description.trim());
    formData.append("price", form.price);
    formData.append("category", form.category);
    formData.append("preparationTime", form.preparationTime);
    formData.append("isVegetarian", String(form.isVegetarian));
    formData.append("isAvailable", String(form.isAvailable));

    if (imageFile) {
      formData.append("image", imageFile);
    } else if (form.imageUrl.trim()) {
      formData.append("imageUrl", form.imageUrl.trim());
    }

    onSubmit(formData);
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="modal-header">
          <h2>{initialFood ? "Edit Menu Item" : "Add New Food Item"}</h2>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="food-name">Dish Name</label>
            <input
              id="food-name"
              name="name"
              className="form-control"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="e.g., Wood-Fired Pepperoni Pizza"
            />
          </div>

          <div className="form-group">
            <label htmlFor="food-desc">Description</label>
            <textarea
              id="food-desc"
              name="description"
              className="form-control"
              rows="3"
              value={form.description}
              onChange={handleChange}
              required
              placeholder="Highlight ingredients, flavors, and portion details..."
            />
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label htmlFor="food-price">Price (₹)</label>
              <input
                id="food-price"
                name="price"
                type="number"
                step="0.01"
                min="0"
                className="form-control"
                value={form.price}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="food-category">Category</label>
              <select
                id="food-category"
                name="category"
                className="form-control"
                value={form.category}
                onChange={handleChange}
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label htmlFor="food-prep">Prep Time (mins)</label>
              <input
                id="food-prep"
                name="preparationTime"
                type="number"
                min="1"
                className="form-control"
                value={form.preparationTime}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="food-image-url">Image URL (optional)</label>
              <input
                id="food-image-url"
                name="imageUrl"
                type="url"
                className="form-control"
                value={form.imageUrl}
                onChange={handleChange}
                placeholder="https://..."
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="food-image-file">Or Upload Image File</label>
            <input
              id="food-image-file"
              type="file"
              accept="image/*"
              className="form-control"
              onChange={(e) => setImageFile(e.target.files?.[0] || null)}
            />
          </div>

          <div style={{ display: "flex", gap: 20, marginBottom: 20 }}>
            <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input
                type="checkbox"
                name="isVegetarian"
                checked={form.isVegetarian}
                onChange={handleChange}
              />
              <span>Vegetarian</span>
            </label>

            <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input
                type="checkbox"
                name="isAvailable"
                checked={form.isAvailable}
                onChange={handleChange}
              />
              <span>Available on Menu</span>
            </label>
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-admin"
              disabled={submitting}
            >
              {submitting
                ? "Saving..."
                : initialFood
                ? "Update Dish"
                : "Add Dish to Menu"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
