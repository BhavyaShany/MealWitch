import { Link } from "react-router-dom";
import { Bike, Clock, ShieldCheck, Store, UtensilsCrossed } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export default function HeroBanner() {
  const { isAuthenticated, isCustomer, isAdmin, user } = useAuth();

  return (
    <section className="menu-hero">
      <div className="menu-hero-copy">
        <span className="menu-hero-tag">
          <Bike size={14} /> Free delivery on orders ₹500+
        </span>

        <h1>
          {isCustomer ? `Hungry, ${user.name.split(" ")[0]}?` : "Freshly made. Delivered hot."}
        </h1>
        <p>
          {isAdmin
            ? "You're signed in as a seller. Your dishes are live on this menu — manage them from the dashboard."
            : "Browse the kitchen's live menu, add dishes to your cart, and track every order from prep to doorstep."}
        </p>

        <div className="menu-hero-meta">
          <span>
            <Clock size={15} /> 15–25 min average
          </span>
          <span>
            <UtensilsCrossed size={15} /> Cooked to order
          </span>
        </div>

        <div className="menu-hero-actions">
          {!isAuthenticated && (
            <Link to="/login" className="btn btn-primary">
              Sign in as Customer
            </Link>
          )}
          {isAuthenticated && isCustomer && (
            <Link to="/orders" className="btn btn-secondary">
              Track my orders
            </Link>
          )}
          {isAdmin && (
            <Link to="/seller/dashboard" className="btn btn-seller">
              <ShieldCheck size={16} /> Seller Dashboard
            </Link>
          )}
          {!isAuthenticated && (
            <Link to="/seller/login" className="btn btn-secondary">
              <Store size={16} /> Seller Portal
            </Link>
          )}
        </div>
      </div>

      <div className="menu-hero-media" aria-hidden="true">
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1100&q=80"
          alt=""
          loading="lazy"
        />
        <div className="menu-hero-chip">
          <strong>15–25 min</strong>
          <span>Average delivery time</span>
        </div>
      </div>
    </section>
  );
}
