import axiosInstence from "../lib/axios.js";

export const sessionApi = {
  createSession: async (data) => {
    const response = await axiosInstence.post("/sessions", data);
    return response.data;
  },

  getActiveSessions: async (data) => {
    const response = await axiosInstence.get("/sessions/active");
    return response.data;
  },

  gerMyRecentSessions: async () => {
    const response = await axiosInstence.get(`/sessions/my-recent`);
    return response.data;
  },

  getSessionsById: async (id) => {
    const response = await axiosInstence.get(`/sessions/${id}`);
    return response.data;
  },

  joinSession: async (id) => {
    const response = await axiosInstence.put(`/sessions/${id}/join`);
    return response.data;
  },

  endSession: async (id) => {
    const response = await axiosInstence.delete(`/sessions/${id}/end`);
    return response.data;
  },

  getStreamToken: async () => {
    const response = await axiosInstence.get("/chat/token");
    return response.data;
  },
};
