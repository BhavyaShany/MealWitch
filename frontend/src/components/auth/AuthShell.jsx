import { Link } from "react-router-dom";
import { ArrowLeft, Check } from "lucide-react";

const COPIES = {
  customer: {
    tag: "For hungry humans",
    heading: "Dinner plans, handled.",
    points: [
      "Browse the kitchen's live menu",
      "Track every order from prep to doorstep",
      "Free delivery on orders over ₹500",
    ],
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
    footnote: "Customer portal · order, track, repeat",
  },
  seller: {
    tag: "For restaurant teams",
    heading: "Run your kitchen from one screen.",
    points: [
      "Publish new dishes in seconds",
      "Control availability during service",
      "Move orders from pending to delivered",
    ],
    image:
      "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=80",
    footnote: "Seller portal · menu, stock, fulfillment",
  },
};

export default function AuthShell({
  variant = "customer",
  badge,
  title,
  subtitle,
  children,
  footer,
  alt,
}) {
  const copy = COPIES[variant] || COPIES.customer;

  return (
    <section className={`auth-page ${variant}`}>
      <aside className="auth-visual">
        <span className="auth-visual-tag">{copy.tag}</span>

        <div className="auth-visual-copy">
          <h2>{copy.heading}</h2>
          <ul className="auth-visual-points">
            {copy.points.map((point) => (
              <li key={point}>
                <Check size={15} /> {point}
              </li>
            ))}
          </ul>
        </div>

        <span className="auth-visual-foot">{copy.footnote}</span>
      </aside>

      <div className="auth-panel">
        <Link to="/" className="auth-home">
          <ArrowLeft size={15} /> Back to home
        </Link>

        <span className={`portal-badge ${variant}`}>{badge}</span>
        <h1>{title}</h1>
        <p className="auth-subtitle">{subtitle}</p>

        {children}
        {footer}
        {alt}
      </div>
    </section>
  );
}
