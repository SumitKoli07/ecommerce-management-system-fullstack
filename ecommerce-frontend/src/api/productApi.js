import axiosPrivate from "./axiosPrivate";

// GET all products
export const getAllProducts = async () => {
  const res = await axiosPrivate.get("/products");
  return res.data;
};

// GET product by id
export const getProductById = async (id) => {
  const res = await axiosPrivate.get(`/products/${id}`);
  return res.data;
};

// SEARCH products
export const searchProducts = async (keyword) => {
  const res = await axiosPrivate.get(`/products/search?keyword=${keyword}`);
  return res.data;
};

// GET by category
export const getProductsByCategory = async (categoryId) => {
  const res = await axiosPrivate.get(`/products/category/${categoryId}`);
  return res.data;
};
