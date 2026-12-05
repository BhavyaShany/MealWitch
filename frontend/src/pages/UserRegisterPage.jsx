import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserPlus } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import AuthShell from "../components/auth/AuthShell";

export default function UserRegisterPage() {
  const { registerUser } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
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
      await registerUser(form);
      navigate("/menu", { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      variant="customer"
      badge={
        <>
          <UserPlus size={14} /> New Customer
        </>
      }
      title="Create your account"
      subtitle="Register once, then order from the live menu and track every delivery."
      footer={
        <div className="auth-switch">
          Already have a customer account? <Link to="/login">Sign in</Link>
        </div>
      }
      alt={
        <div className="auth-alt">
          Opening a restaurant instead?{" "}
          <Link to="/seller/register">Register as a Seller</Link>
        </div>
      }
    >
      {error && <div className="alert alert-error">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-row-2">
          <div className="form-group">
            <label htmlFor="reg-name">Full Name</label>
            <input
              id="reg-name"
              name="name"
              className="form-control"
              autoComplete="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="Alex Morgan"
            />
          </div>

          <div className="form-group">
            <label htmlFor="reg-phone">Phone Number</label>
            <input
              id="reg-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              className="form-control"
              value={form.phone}
              onChange={handleChange}
              placeholder="555-0199"
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="reg-email">Email Address</label>
          <input
            id="reg-email"
            name="email"
            type="text"
            inputMode="email"
            autoComplete="email"
            className="form-control"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="Enter your email"
          />
        </div>

        <div className="form-group">
          <label htmlFor="reg-password">Password (min 6 characters)</label>
          <input
            id="reg-password"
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
          <label htmlFor="reg-address">Default Delivery Address</label>
          <input
            id="reg-address"
            name="address"
            autoComplete="street-address"
            className="form-control"
            value={form.address}
            onChange={handleChange}
            placeholder="42 Campus Dorms, Apt 3B"
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary auth-submit"
          disabled={submitting}
        >
          {submitting ? "Creating account..." : "Create customer account"}
        </button>
      </form>
    </AuthShell>
  );
}
