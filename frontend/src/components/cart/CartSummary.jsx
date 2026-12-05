import { formatPrice } from "../../utils/currency";

export default function CartSummary({
  subtotal,
  deliveryFee,
  total,
  freeDeliveryThreshold,
}) {
  const remainingForFree = Math.max(0, freeDeliveryThreshold - subtotal);

  return (
    <div style={{ marginBottom: 18 }}>
      <div className="summary-line">
        <span>Subtotal</span>
        <span>{formatPrice(subtotal)}</span>
      </div>
      <div className="summary-line">
        <span>Delivery Fee</span>
        <span>{deliveryFee === 0 ? "FREE" : formatPrice(deliveryFee)}</span>
      </div>
      {subtotal > 0 && subtotal < freeDeliveryThreshold && (
        <p style={{ fontSize: "0.82rem", color: "var(--primary)", margin: "6px 0" }}>
          Add {formatPrice(remainingForFree)} more to unlock free delivery!
        </p>
      )}
      <div className="summary-total">
        <span>Total</span>
        <span>{formatPrice(total)}</span>
      </div>
    </div>
  );
}
