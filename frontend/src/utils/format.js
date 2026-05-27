import { format, formatDistanceToNowStrict } from "date-fns";

export const formatDateTime = (value) => format(new Date(value), "MMM d, yyyy p");
export const formatRelative = (value) => formatDistanceToNowStrict(new Date(value), { addSuffix: true });
export const formatMinutes = (value = 0) => `${Math.floor(value / 60)}h ${value % 60}m`;
export const formatTimer = (ms = 0) => {
  const totalSeconds = Math.max(Math.floor(ms / 1000), 0);
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
};
