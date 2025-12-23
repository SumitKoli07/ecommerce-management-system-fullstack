import axiosPrivate from "./axiosPrivate";

// 📦 Place order
export const placeOrder = async (userId, orderData) => {
  const res = await axiosPrivate.post(`/orders/${userId}`, orderData);
  return res.data;
};

// 📄 Get single order
export const getOrderById = async (orderId) => {
  const res = await axiosPrivate.get(`/orders/${orderId}`);
  return res.data;
};

// 📚 Get orders of a user
export const getOrdersByUser = async (userId) => {
  const res = await axiosPrivate.get(`/orders/user/${userId}`);
  return res.data;
};

// ❌ Cancel order
export const cancelOrder = async (orderId) => {
  await axiosPrivate.put(`/orders/${orderId}/cancel`);
};
