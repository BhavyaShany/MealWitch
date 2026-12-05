import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ChefHat,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Store,
  Timer,
  UtensilsCrossed,
} from "lucide-react";
import { fetchFoodsApi } from "../api/foodApi";
import { useAuth } from "../context/AuthContext";
import { resolveImageUrl } from "../utils/media";
import { formatPrice } from "../utils/currency";
import BrandWord from "../components/common/BrandWord";

const COLLAGE = [
  {
    src: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
    alt: "Smash burger with melted cheese",
    className: "collage-img collage-burger",
  },
  {
    src: "https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=400&q=80",
    alt: "Fresh orange slices",
    className: "collage-img collage-oranges",
  },
  {
    src: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80",
    alt: "Fresh salad bowl",
    className: "collage-img collage-salad",
  },
  {
    src: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=500&q=80",
    alt: "Loaded taco plate",
    className: "collage-img collage-tacos",
  },
  {
    src: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=400&q=80",
    alt: "Iced matcha latte",
    className: "collage-img collage-drink",
  },
];

const FALLBACK = [
  {
    _id: "fallback-1",
    name: "Smoky Maple Smash Burger",
    category: "Burgers",
    price: 399,
    imageUrl: COLLAGE[0].src,
    preparationTime: 15,
  },
  {
    _id: "fallback-2",
    name: "Charred Citrus Chicken Bowl",
    category: "Mains",
    price: 429,
    imageUrl: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
    preparationTime: 22,
  },
  {
    _id: "fallback-3",
    name: "Classic Margherita Basil Pizza",
    category: "Pizzas",
    price: 349,
    imageUrl: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80",
    preparationTime: 16,
  },
  {
    _id: "fallback-4",
    name: "Spiced Paneer Tikka Wrap",
    category: "Mains",
    price: 249,
    imageUrl: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80",
    preparationTime: 16,
  },
];

export default function LandingPage() {
  const { isAuthenticated, isAdmin, isCustomer, user, logout } = useAuth();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [popular, setPopular] = useState([]);

  useEffect(() => {
    let ignore = false;
    const loadPopular = async () => {
      try {
        const data = await fetchFoodsApi();
        if (!ignore) setPopular((data.foods || []).slice(0, 4));
      } catch {
        if (!ignore) setPopular([]);
      }
    };
    loadPopular();
    return () => {
      ignore = true;
    };
  }, []);

  const customerEntry = isCustomer ? "/menu" : "/login";
  const sellerEntry = isAdmin ? "/seller/dashboard" : "/seller/login";

  const handleSearch = (event) => {
    event.preventDefault();
    const query = searchTerm.trim();
    navigate(query ? `/menu?search=${encodeURIComponent(query)}` : "/menu");
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const popularFoods = popular.length > 0 ? popular : FALLBACK;
  const isSample = popular.length === 0;

  return (
    <div className="landing">
      <header className="landing-nav">
        <div className="landing-nav-inner">
          <Link to="/" className="landing-brand">
            <span className="brand-badge">
              <ChefHat size={20} />
            </span>
            <BrandWord />
          </Link>

          <nav className="landing-nav-links" aria-label="Landing navigation">
            <Link to="/menu" className="landing-ghost-link">
              Browse menu
            </Link>
            {isAuthenticated ? (
              <>
                <Link
                  to={isAdmin ? "/seller/dashboard" : "/menu"}
                  className="landing-ghost-link landing-user"
                >
                  {isAdmin ? <ShieldCheck size={15} /> : <UtensilsCrossed size={15} />}
                  {user.name}
                </Link>
                <button
                  type="button"
                  className="landing-solid-link"
                  onClick={handleLogout}
                >
                  Sign out
                </button>
              </>
            ) : (
              <>
                <Link to="/seller/login" className="landing-ghost-link">
                  Seller Portal
                </Link>
                <Link to="/login" className="landing-solid-link">
                  Sign In
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <section className="landing-hero">
        <div className="landing-hero-inner">
          <div className="landing-hero-copy">
            <span className="landing-kicker">
              <Sparkles size={14} /> Local kitchens, delivered hot
            </span>
            <h1 className="landing-title">
              Restaurants and more, delivered to your door
            </h1>
            <p className="landing-lead">
              Order from MealWitch's live menu, or open your own kitchen and
              publish dishes for hungry customers. Two portals, one platform.
            </p>

            <form className="landing-search" onSubmit={handleSearch}>
              <Search size={19} className="landing-search-icon" />
              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search burgers, bowls, pizza..."
                aria-label="Search the MealWitch menu"
              />
              <button type="submit" aria-label="Search the menu">
                <ArrowRight size={18} />
              </button>
            </form>
            <p className="landing-search-note">
              Free delivery on orders over ₹500 · Track every order live
            </p>

            <div className="landing-actions">
              <Link to={customerEntry} className="role-button role-button-light">
                <span className="role-button-icon">
                  <UtensilsCrossed size={19} />
                </span>
                <span className="role-button-text">
                  <strong>Customer?</strong>
                  <small>Go to the menu and order</small>
                </span>
                <ArrowRight size={18} className="role-button-arrow" />
              </Link>

              <Link to={sellerEntry} className="role-button role-button-outline">
                <span className="role-button-icon">
                  <Store size={19} />
                </span>
                <span className="role-button-text">
                  <strong>Seller?</strong>
                  <small>Add dishes &amp; manage orders</small>
                </span>
                <ArrowRight size={18} className="role-button-arrow" />
              </Link>
            </div>
          </div>

          <div className="landing-collage" aria-hidden="true">
            {COLLAGE.map((image) => (
              <img
                key={image.className}
                src={image.src}
                alt={image.alt}
                className={image.className}
                loading="lazy"
              />
            ))}
            <div className="collage-chip collage-rating">
              <Star size={15} fill="currentColor" />
              <span>
                <strong>4.9</strong> from 2k+ orders
              </span>
            </div>
            <div className="collage-chip collage-delivery">
              <Timer size={15} />
              <span>
                <strong>15–25 min</strong> average delivery
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="landing-section">
        <div className="landing-section-inner">
          <div className="section-heading">
            <span className="section-eyebrow">Two portals, one platform</span>
            <h2>How do you want to use MealWitch?</h2>
          </div>

          <div className="role-cards">
            <article className="role-card customer">
              <span className="role-card-icon">
                <UtensilsCrossed size={20} />
              </span>
              <h3>I&apos;m a Customer?</h3>
              <p>
                Create a free account, browse the kitchen's live menu, build a
                cart, and follow your order from prep to doorstep.
              </p>
              <ul className="role-card-list">
                <li>Browse by category or search dishes</li>
                <li>Cart with live delivery-fee calculation</li>
                <li>Order tracking on your account</li>
              </ul>
              <div className="role-card-cta">
                <Link to={customerEntry} className="btn btn-primary">
                  {isCustomer ? "Go to the menu" : "Continue as Customer"}
                </Link>
                {!isCustomer && (
                  <Link to="/register" className="role-card-link">
                    Create a customer account
                  </Link>
                )}
              </div>
            </article>

            <article className="role-card seller">
              <span className="role-card-icon">
                <Store size={20} />
              </span>
              <h3>I&apos;m a Seller?</h3>
              <p>
                Register your kitchen, add dishes to the menu, control
                availability, and move customer orders through the kitchen.
              </p>
              <ul className="role-card-list">
                <li>Add and edit menu dishes</li>
                <li>Toggle dishes available or sold out</li>
                <li>Update order status end to end</li>
              </ul>
              <div className="role-card-cta">
                <Link to={sellerEntry} className="btn btn-seller">
                  {isAdmin ? "Open seller dashboard" : "Continue as Seller"}
                </Link>
                {!isAdmin && (
                  <Link to="/seller/register" className="role-card-link">
                    Register your restaurant
                  </Link>
                )}
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="landing-section landing-popular">
        <div className="landing-section-inner">
          <div className="section-heading section-heading-row">
            <div>
              <span className="section-eyebrow">
                {isSample ? "Sample dishes" : "From the live kitchen"}
              </span>
              <h2>Popular right now</h2>
            </div>
            <Link to="/menu" className="btn btn-secondary btn-sm">
              See full menu <ArrowRight size={15} />
            </Link>
          </div>

          <div className="popular-grid">
            {popularFoods.map((food) => (
              <Link to="/menu" key={food._id} className="popular-card">
                <img
                  src={resolveImageUrl(food.imageUrl)}
                  alt={food.name}
                  loading="lazy"
                />
                <div className="popular-card-body">
                  <span className="popular-category">{food.category}</span>
                  <strong>{food.name}</strong>
                  <span className="popular-meta">
                    {formatPrice(food.price)}
                    {food.preparationTime ? ` · ${food.preparationTime} min` : ""}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <footer className="landing-footer">
        <div className="landing-footer-inner">
          <span className="landing-footer-brand">
            <ChefHat size={18} /> <BrandWord />
          </span>
          <span>
            Second-year full-stack MERN capstone · MongoDB, Express, React, Node
          </span>
          <span className="footer-links">
            <Link to="/menu">Menu</Link>
            <Link to="/login">Customer Login</Link>
            <Link to="/seller/login">Seller Portal</Link>
          </span>
        </div>
      </footer>
    </div>
  );
}
