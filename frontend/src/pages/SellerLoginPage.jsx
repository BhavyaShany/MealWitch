import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Store } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import AuthShell from "../components/auth/AuthShell";

export default function SellerLoginPage() {
  const { loginAdmin } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!email.includes("@")) {
      setError("Email must contain an @ symbol.");
      return;
    }
    setSubmitting(true);
    try {
      await loginAdmin({ email, password });
      navigate("/seller/dashboard", { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Seller login failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      variant="seller"
      badge={
        <>
          <Store size={14} /> Seller Portal
        </>
      }
      title="Seller Login"
      subtitle="Sign in with the seller account you registered to run your kitchen."
      footer={
        <div className="auth-switch">
          New kitchen on MealWitch?{" "}
          <Link to="/seller/register">Register your restaurant</Link>
        </div>
      }
      alt={
        <div className="auth-alt">
          Looking to order food?{" "}
          <Link to="/login">Go to the Customer portal</Link>
        </div>
      }
    >
      {error && <div className="alert alert-error">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="seller-email">Seller Email</label>
          <input
            id="seller-email"
            type="text"
            inputMode="email"
            autoComplete="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your seller email"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="seller-password">Password</label>
          <input
            id="seller-password"
            type="password"
            autoComplete="current-password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
          />
        </div>

        <button
          type="submit"
          className="btn btn-seller auth-submit"
          disabled={submitting}
        >
          {submitting ? "Verifying..." : "Sign in to Seller Dashboard"}
        </button>
      </form>
    </AuthShell>
  );
}
