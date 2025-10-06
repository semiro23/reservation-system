import api from "./api";

export const listHotels = (params = {}) => {
  const search = new URLSearchParams();
  if (params.location) search.set("location", params.location);
  if (params.min != null) search.set("min", String(params.min));
  if (params.max != null) search.set("max", String(params.max));
  const qs = search.toString();
  return api.get(`/hotels${qs ? `?${qs}` : ""}`).then(r => r.data);
};

export const getHotel = (id) => api.get(`/hotels/${id}`).then(r => r.data);



