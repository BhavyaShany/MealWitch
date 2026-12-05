import axiosClient from "./axiosClient";

export const fetchFoodsApi = async (params = {}) => {
  const { data } = await axiosClient.get("/foods", { params });
  return data;
};

export const createFoodApi = async (formData) => {
  const { data } = await axiosClient.post("/foods", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
};

export const updateFoodApi = async (id, formData) => {
  const { data } = await axiosClient.put(`/foods/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
};

export const deleteFoodApi = async (id) => {
  const { data } = await axiosClient.delete(`/foods/${id}`);
  return data;
};
