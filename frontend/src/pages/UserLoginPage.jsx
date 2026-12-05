import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { User } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import AuthShell from "../components/auth/AuthShell";

export default function UserLoginPage() {
  const { loginUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || "/menu";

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
      await loginUser({ email, password });
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to log in.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      variant="customer"
      badge={
        <>
          <User size={14} /> Customer Portal
        </>
      }
      title="Customer Login"
      subtitle="Sign in with the account you registered to order from the kitchen."
      footer={
        <div className="auth-switch">
          New to MealWitch? <Link to="/register">Create a customer account</Link>
        </div>
      }
      alt={
        <div className="auth-alt">
          Running a restaurant?{" "}
          <Link to="/seller/login">Go to the Seller portal</Link>
        </div>
      }
    >
      {error && <div className="alert alert-error">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="user-email">Email Address</label>
          <input
            id="user-email"
            type="text"
            inputMode="email"
            autoComplete="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="user-password">Password</label>
          <input
            id="user-password"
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
          className="btn btn-primary auth-submit"
          disabled={submitting}
        >
          {submitting ? "Signing in..." : "Sign in as Customer"}
        </button>
      </form>
    </AuthShell>
  );
}
