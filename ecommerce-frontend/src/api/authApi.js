import axiosPublic from "./axiosPublic";

export const loginUser = async (email, password) => {
  const response = await axiosPublic.post("/auth/login", {
    email,
    password,
  });

  // 🔐 handle both: string or { token: "..." }
  return typeof response.data === "string"
    ? response.data
    : response.data.token;
};

export const registerUser = async (data) => {
  const response = await axiosPublic.post("/auth/register", data);
  return response.data;
};
