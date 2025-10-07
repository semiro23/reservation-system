import api from "./api";

export const getWishlist = async () => {
  const response = await api.get("/wishlist");
  return response.data;
};

export const addToWishlist = async (hotelId) => {
  const response = await api.post("/wishlist", { hotelId });
  return response.data;
};

export const removeFromWishlist = async (hotelId) => {
  const response = await api.delete(`/wishlist/${hotelId}`);
  return response.data;
};

export const clearWishlist = async () => {
  const response = await api.delete("/wishlist");
  return response.data;
};
