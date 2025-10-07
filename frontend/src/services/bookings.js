import api from "./api";

export const createBooking = (bookingData) => {
  return api.post("/bookings", bookingData).then(r => r.data);
};

export const getUserBookings = () => {
  return api.get("/bookings").then(r => r.data);
};

export const listBookings = () => {
  return api.get("/bookings").then(r => r.data);
};

export const getBooking = (id) => {
  return api.get(`/bookings/${id}`).then(r => r.data);
};

export const updateBooking = (id, updateData) => {
  return api.put(`/bookings/${id}`, updateData).then(r => r.data);
};

export const cancelBooking = (id) => {
  return api.delete(`/bookings/${id}`).then(r => r.data);
};
