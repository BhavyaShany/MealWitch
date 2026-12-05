import axiosClient from "./axiosClient";

export const createOrderApi = async (payload) => {
  const { data } = await axiosClient.post("/orders", payload);
  return data;
};

export const fetchMyOrdersApi = async () => {
  const { data } = await axiosClient.get("/orders/my-orders");
  return data;
};

export const fetchAllOrdersApi = async () => {
  const { data } = await axiosClient.get("/orders");
  return data;
};

export const updateOrderStatusApi = async (orderId, status) => {
  const { data } = await axiosClient.patch(`/orders/${orderId}/status`, { status });
  return data;
};
