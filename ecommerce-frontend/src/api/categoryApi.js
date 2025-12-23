import axiosPublic from "./axiosPublic";

export const getAllCategories = async () => {
  const res = await axiosPublic.get("/categories");
  return res.data;
};
