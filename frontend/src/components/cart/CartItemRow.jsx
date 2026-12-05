import { Minus, Plus, Trash2 } from "lucide-react";
import { formatPrice } from "../../utils/currency";
import { resolveImageUrl } from "../../utils/media";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80";

export default function CartItemRow({ item, onUpdateQuantity, onRemove }) {
  return (
    <div className="cart-row">
      <img
        src={resolveImageUrl(item.imageUrl, FALLBACK_IMAGE)}
        alt={item.name}
        className="cart-thumb"
      />

      <div>
        <h3 style={{ margin: "0 0 4px", fontSize: "1rem" }}>{item.name}</h3>
        <span style={{ color: "var(--text-muted)", fontSize: "0.88rem" }}>
          {formatPrice(item.price)} each
        </span>
      </div>

      <div className="qty-stepper">
        <button
          type="button"
          aria-label={`Decrease ${item.name}`}
          onClick={() => onUpdateQuantity(item._id, item.quantity - 1)}
        >
          <Minus size={14} />
        </button>
        <span>{item.quantity}</span>
        <button
          type="button"
          aria-label={`Increase ${item.name}`}
          onClick={() => onUpdateQuantity(item._id, item.quantity + 1)}
        >
          <Plus size={14} />
        </button>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <strong>{formatPrice(item.price * item.quantity)}</strong>
        <button
          type="button"
          className="btn btn-danger btn-sm"
          aria-label={`Remove ${item.name}`}
          onClick={() => onRemove(item._id)}
        >
          <Trash2 size={15} />
        </button>
      </div>
    </div>
  );
}
