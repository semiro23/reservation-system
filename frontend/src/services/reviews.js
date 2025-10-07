import api from "./api";

export const getHotelReviews = async (hotelId, params = {}) => {
  const response = await api.get(`/reviews/hotel/${hotelId}`, { params });
  return response.data;
};

export const getUserReviews = async () => {
  const response = await api.get("/reviews/user/me");
  return response.data;
};

export const getReview = async (reviewId) => {
  const response = await api.get(`/reviews/${reviewId}`);
  return response.data;
};

export const createReview = async (reviewData) => {
  const response = await api.post("/reviews", reviewData);
  return response.data;
};

export const updateReview = async (reviewId, reviewData) => {
  const response = await api.put(`/reviews/${reviewId}`, reviewData);
  return response.data;
};

export const deleteReview = async (reviewId) => {
  const response = await api.delete(`/reviews/${reviewId}`);
  return response.data;
};

export const markReviewHelpful = async (reviewId) => {
  const response = await api.post(`/reviews/${reviewId}/helpful`);
  return response.data;
};
