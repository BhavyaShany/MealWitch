import { NavLink, useNavigate } from "react-router-dom";
import {
  ChefHat,
  LogOut,
  Package,
  ShieldCheck,
  ShoppingBag,
  Store,
  User,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import BrandWord from "./BrandWord";

export default function Navbar() {
  const { user, isAuthenticated, isAdmin, isCustomer, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink to={isAdmin ? "/seller/dashboard" : "/menu"} className="brand-logo">
          <span className="brand-badge">
            <ChefHat size={20} />
          </span>
          <BrandWord />
        </NavLink>

        <nav className="nav-links" aria-label="Primary Navigation">
          <NavLink to="/menu" className="nav-link" end>
            Menu
          </NavLink>

          {!isAdmin && (
            <NavLink to="/cart" className="nav-link">
              <ShoppingBag size={17} />
              <span>Cart</span>
              {itemCount > 0 && (
                <span className="cart-count-badge">{itemCount}</span>
              )}
            </NavLink>
          )}

          {isCustomer && (
            <NavLink to="/orders" className="nav-link">
              <Package size={17} />
              <span>My Orders</span>
            </NavLink>
          )}

          {isAdmin && (
            <NavLink to="/seller/dashboard" className="nav-link admin-pill">
              <ShieldCheck size={17} />
              <span>Seller Dashboard</span>
            </NavLink>
          )}

          {!isAuthenticated ? (
            <>
              <NavLink to="/login" className="nav-link">
                <User size={17} />
                <span>Customer Login</span>
              </NavLink>
              <NavLink to="/seller/login" className="nav-link admin-pill">
                <Store size={17} />
                <span>Seller Portal</span>
              </NavLink>
            </>
          ) : (
            <>
              <span className="user-chip">
                {isAdmin ? <ShieldCheck size={15} /> : <User size={15} />}
                <span>{user.name}</span>
              </span>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleLogout}
              >
                <LogOut size={15} />
                <span>Logout</span>
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
