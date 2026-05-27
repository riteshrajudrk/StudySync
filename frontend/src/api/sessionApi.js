import { api } from "./client";

export const sessionApi = {
  getState: (roomId) => api.get(`/sessions/${roomId}/state`),
  start: (roomId, payload) => api.post(`/sessions/${roomId}/start`, payload),
  pause: (roomId) => api.post(`/sessions/${roomId}/pause`),
  resume: (roomId) => api.post(`/sessions/${roomId}/resume`),
  end: (roomId) => api.post(`/sessions/${roomId}/end`)
};
