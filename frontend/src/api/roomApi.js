import { api } from "./client";

export const roomApi = {
  list: (search = "") => api.get(`/rooms${search ? `?search=${encodeURIComponent(search)}` : ""}`),
  create: (payload) => api.post("/rooms", payload),
  details: (roomId) => api.get(`/rooms/${roomId}`),
  join: (roomId) => api.post(`/rooms/${roomId}/join`),
  leave: (roomId) => api.post(`/rooms/${roomId}/leave`),
  joinByCode: (inviteCode) => api.post("/rooms/join-by-code", { inviteCode }),
  delete: (roomId) => api.delete(`/rooms/${roomId}`),
  refreshInviteCode: (roomId) => api.patch(`/rooms/${roomId}/invite-code`)
};
