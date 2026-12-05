import axios from "axios";

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
});

// Attach JWT from localStorage to outgoing API requests.
axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("mealwitch_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosClient;
