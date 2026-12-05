import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Store } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import AuthShell from "../components/auth/AuthShell";

export default function SellerRegisterPage() {
  const { registerSeller } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    restaurantName: "",
    email: "",
    password: "",
    phone: "",
    address: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.email.includes("@")) {
      setError("Email must contain an @ symbol.");
      return;
    }
    setSubmitting(true);
    try {
      await registerSeller(form);
      navigate("/seller/dashboard", { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      variant="seller"
      badge={
        <>
          <Store size={14} /> New Seller
        </>
      }
      title="Register your restaurant"
      subtitle="Create a seller account to publish dishes and manage incoming orders."
      footer={
        <div className="auth-switch">
          Already selling on MealWitch? <Link to="/seller/login">Sign in</Link>
        </div>
      }
      alt={
        <div className="auth-alt">
          Just here to eat?{" "}
          <Link to="/register">Create a customer account</Link>
        </div>
      }
    >
      {error && <div className="alert alert-error">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-row-2">
          <div className="form-group">
            <label htmlFor="seller-owner-name">Owner Name</label>
            <input
              id="seller-owner-name"
              name="name"
              className="form-control"
              autoComplete="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="Jordan Lee"
            />
          </div>

          <div className="form-group">
            <label htmlFor="seller-restaurant">Restaurant Name</label>
            <input
              id="seller-restaurant"
              name="restaurantName"
              className="form-control"
              autoComplete="organization"
              value={form.restaurantName}
              onChange={handleChange}
              required
              placeholder="MealWitch Kitchen"
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="seller-reg-email">Seller Email</label>
          <input
            id="seller-reg-email"
            name="email"
            type="text"
            inputMode="email"
            autoComplete="email"
            className="form-control"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="Enter your seller email"
          />
        </div>

        <div className="form-row-2">
          <div className="form-group">
            <label htmlFor="seller-reg-password">Password (min 6)</label>
            <input
              id="seller-reg-password"
              name="password"
              type="password"
              autoComplete="new-password"
              minLength={6}
              className="form-control"
              value={form.password}
              onChange={handleChange}
              required
              placeholder="Create a secure password"
            />
          </div>

          <div className="form-group">
            <label htmlFor="seller-reg-phone">Kitchen Phone</label>
            <input
              id="seller-reg-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              className="form-control"
              value={form.phone}
              onChange={handleChange}
              placeholder="555-0100"
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="seller-reg-address">Kitchen Address</label>
          <input
            id="seller-reg-address"
            name="address"
            autoComplete="street-address"
            className="form-control"
            value={form.address}
            onChange={handleChange}
            placeholder="101 Culinary Ave, Kitchen HQ"
          />
        </div>

        <button
          type="submit"
          className="btn btn-seller auth-submit"
          disabled={submitting}
        >
          {submitting ? "Creating seller account..." : "Create seller account"}
        </button>
      </form>
    </AuthShell>
  );
}
