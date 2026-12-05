import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Spinner from "./Spinner";

export default function ProtectedRoute({ children, requiredRole }) {
  const { user, loading, isAuthenticated } = useAuth();
  const location = useLocation();

  if (loading) {
    return <Spinner label="Verifying session..." />;
  }

  if (!isAuthenticated) {
    const fallbackLogin = requiredRole === "admin" ? "/seller/login" : "/login";
    return <Navigate to={fallbackLogin} state={{ from: location }} replace />;
  }

  if (requiredRole && user.role !== requiredRole) {
    const redirectPath = user.role === "admin" ? "/seller/dashboard" : "/menu";
    return <Navigate to={redirectPath} replace />;
  }

  return children;
}
