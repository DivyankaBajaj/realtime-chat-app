import api from "./axios";
export const getConversations = () => api.get("/conversations");
export const createConversation = (userId) => api.post("/conversations", { userId });
export const createGroup = (data) => api.post("/conversations/group", data);
export const markAsRead = (id) => api.post(`/conversations/${id}/read`);