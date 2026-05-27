import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { Message } from "../models/Message.js";
import { User } from "../models/User.js";
import { Room } from "../models/Room.js";
import { timerManager } from "../services/timerManager.js";

const onlineUsers = new Map();

const serializeTimer = (roomId) => {
  const timer = timerManager.get(roomId);
  if (!timer) {
    return null;
  }
  return {
    ...timer,
    remainingMs: timerManager.getRemainingMs(roomId)
  };
};

export const registerSocketServer = (io) => {
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth?.token;
      if (!token) {
        return next(new Error("Unauthorized"));
      }
      const payload = jwt.verify(token, env.jwtSecret);
      const user = await User.findById(payload.userId).select("-password");
      if (!user) {
        return next(new Error("Unauthorized"));
      }
      socket.user = user;
      next();
    } catch (error) {
      next(new Error("Unauthorized"));
    }
  });

  io.on("connection", (socket) => {
    onlineUsers.set(socket.user._id.toString(), true);
    io.emit("presence:update", { userId: socket.user._id, isOnline: true });

    socket.on("room:join", async ({ roomId }) => {
      socket.join(roomId);
      io.to(roomId).emit("room:user-joined", {
        roomId,
        user: socket.user
      });

      const room = await Room.findById(roomId).populate("members", "name avatar email studyHours streak");
      io.to(roomId).emit("room:participants", {
        roomId,
        participants: room?.members || []
      });

      const timer = serializeTimer(roomId);
      if (timer) {
        socket.emit("session:state", timer);
      }
    });

    socket.on("room:leave", async ({ roomId }) => {
      socket.leave(roomId);
      io.to(roomId).emit("room:user-left", {
        roomId,
        user: socket.user
      });
      const room = await Room.findById(roomId).populate("members", "name avatar email studyHours streak");
      io.to(roomId).emit("room:participants", {
        roomId,
        participants: room?.members || []
      });
    });

    socket.on("chat:typing", ({ roomId, isTyping }) => {
      socket.to(roomId).emit("chat:typing", {
        roomId,
        user: {
          id: socket.user._id,
          name: socket.user.name
        },
        isTyping
      });
    });

    socket.on("chat:message", async ({ roomId, message }) => {
      const savedMessage = await Message.create({
        roomId,
        sender: socket.user._id,
        message
      });
      const populatedMessage = await savedMessage.populate("sender", "name avatar");
      io.to(roomId).emit("chat:new-message", populatedMessage);
    });

    socket.on("session:started", ({ roomId }) => {
      const timer = serializeTimer(roomId);
      io.to(roomId).emit("session:state", timer);
      io.to(roomId).emit("session:started", { roomId, startedBy: socket.user });
    });

    socket.on("session:paused", ({ roomId }) => {
      io.to(roomId).emit("session:state", serializeTimer(roomId));
      io.to(roomId).emit("session:paused", { roomId, by: socket.user });
    });

    socket.on("session:resumed", ({ roomId }) => {
      io.to(roomId).emit("session:state", serializeTimer(roomId));
      io.to(roomId).emit("session:resumed", { roomId, by: socket.user });
    });

    socket.on("session:ended", ({ roomId }) => {
      io.to(roomId).emit("session:state", null);
      io.to(roomId).emit("session:ended", { roomId, by: socket.user });
    });

    socket.on("disconnect", () => {
      onlineUsers.delete(socket.user._id.toString());
      io.emit("presence:update", { userId: socket.user._id, isOnline: false });
    });
  });
};
