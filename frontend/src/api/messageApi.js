import { api } from "./client";

export const messageApi = {
  list: (roomId) => api.get(`/messages/${roomId}`)
};
