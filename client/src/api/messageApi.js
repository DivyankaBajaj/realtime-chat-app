import api from "./axios";
export const getMessages = (id, page = 1) => api.get(`/messages/${id}?page=${page}`);
export const uploadImage = (formData) => api.post("/messages/upload", formData);