import { createContext, useContext, useEffect, useState } from "react";
import {
  fetchCurrentUserApi,
  loginAdminApi,
  loginUserApi,
  registerSellerApi,
  registerUserApi,
} from "../api/authApi";

const AuthContext = createContext(null);

const TOKEN_KEY = "mealwitch_token";
const USER_KEY = "mealwitch_user";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem(USER_KEY);
    return saved ? JSON.parse(saved) : null;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const verifySession = async () => {
      const token = localStorage.getItem(TOKEN_KEY);
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const data = await fetchCurrentUserApi();
        setUser(data.user);
        localStorage.setItem(USER_KEY, JSON.stringify(data.user));
      } catch {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    verifySession();
  }, []);

  const persistSession = (data) => {
    localStorage.setItem(TOKEN_KEY, data.token);
    localStorage.setItem(USER_KEY, JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  };

  const registerUser = async (payload) => {
    const data = await registerUserApi(payload);
    return persistSession(data);
  };

  const registerSeller = async (payload) => {
    const data = await registerSellerApi(payload);
    return persistSession(data);
  };

  const loginUser = async (credentials) => {
    const data = await loginUserApi(credentials);
    return persistSession(data);
  };

  const loginAdmin = async (credentials) => {
    const data = await loginAdminApi(credentials);
    return persistSession(data);
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setUser(null);
  };

  const value = {
    user,
    loading,
    isAuthenticated: Boolean(user),
    isAdmin: user?.role === "admin",
    isCustomer: user?.role === "user",
    registerUser,
    registerSeller,
    loginUser,
    loginAdmin,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }
  return context;
}
