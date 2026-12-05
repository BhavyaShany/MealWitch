import { useNavigate } from "react-router-dom";
import { Clock, Minus, Plus, ShoppingCart } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import { formatPrice } from "../../utils/currency";
import { resolveImageUrl } from "../../utils/media";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80";

export default function FoodCard({ food }) {
  const { isAdmin, isAuthenticated } = useAuth();
  const { items, addToCart, updateQuantity } = useCart();
  const navigate = useNavigate();

  const cartEntry = items.find((entry) => entry._id === food._id);
  const quantity = cartEntry?.quantity || 0;

  const handleAdd = () => {
    if (!isAuthenticated) {
      navigate("/login", { state: { from: { pathname: "/menu" } } });
      return;
    }
    addToCart(food);
  };

  return (
    <article className="food-card">
      <div className="food-card-media">
        <img
          src={resolveImageUrl(food.imageUrl, FALLBACK_IMAGE)}
          alt={food.name}
          loading="lazy"
        />
        <div className="food-badge-row">
          <span className="pill-tag">{food.category}</span>
          {food.isVegetarian && <span className="pill-tag veg">Veg</span>}
        </div>
      </div>

      <div className="food-card-body">
        <h3 className="food-card-title">{food.name}</h3>
        <p className="food-card-desc">{food.description}</p>

        <div className="food-card-time">
          <Clock size={14} />
          <span>{food.preparationTime || 20} mins</span>
        </div>

        <div className="food-card-meta">
          <span className="food-price">{formatPrice(food.price)}</span>

          {isAdmin ? (
            <span className="pill-tag">Seller View</span>
          ) : quantity > 0 ? (
            <div className="qty-stepper">
              <button
                type="button"
                aria-label={`Decrease ${food.name} quantity`}
                onClick={() => updateQuantity(food._id, quantity - 1)}
              >
                <Minus size={14} />
              </button>
              <span>{quantity}</span>
              <button
                type="button"
                aria-label={`Increase ${food.name} quantity`}
                onClick={handleAdd}
              >
                <Plus size={14} />
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={handleAdd}
            >
              <ShoppingCart size={15} />
              <span>Add to Cart</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
