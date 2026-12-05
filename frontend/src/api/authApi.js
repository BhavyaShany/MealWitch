import axiosClient from "./axiosClient";

export const registerUserApi = async (payload) => {
  const { data } = await axiosClient.post("/auth/register", payload);
  return data;
};

export const registerSellerApi = async (payload) => {
  const { data } = await axiosClient.post("/auth/admin/register", payload);
  return data;
};

export const loginUserApi = async (payload) => {
  const { data } = await axiosClient.post("/auth/login", payload);
  return data;
};

export const loginAdminApi = async (payload) => {
  const { data } = await axiosClient.post("/auth/admin/login", payload);
  return data;
};

export const fetchCurrentUserApi = async () => {
  const { data } = await axiosClient.get("/auth/me");
  return data;
};
