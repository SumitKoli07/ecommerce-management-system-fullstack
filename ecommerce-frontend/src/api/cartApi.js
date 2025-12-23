import axiosPrivate from "./axiosPrivate";

export const addToCart = async (userId, productId, quantity = 1) => {
  const res = await axiosPrivate.post(`/cart/${userId}/add`, {
    productId,
    quantity,
  });
  return res.data;
};

export const getCart = async (userId) => {
  const res = await axiosPrivate.get(`/cart/${userId}`);
  return res.data;
};

export const updateCartItem = async (cartItemId, quantity) => {
  const res = await axiosPrivate.put(
    `/cart/item/${cartItemId}?quantity=${quantity}`
  );
  return res.data;
};

export const removeCartItem = async (cartItemId) => {
  await axiosPrivate.delete(`/cart/item/${cartItemId}`);
};

export const clearCart = async (userId) => {
  await axiosPrivate.delete(`/cart/clear/${userId}`);
};
