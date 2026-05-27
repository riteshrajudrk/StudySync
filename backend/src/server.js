import http from "http";
import { Server } from "socket.io";
import { createApp } from "./app.js";
import { connectDb } from "./config/db.js";
import { env } from "./config/env.js";
import { registerSocketServer } from "./socket/index.js";

const startServer = async () => {
  await connectDb(env.mongoUri);

  const app = createApp();
  const server = http.createServer(app);
  const io = new Server(server, {
    cors: {
      origin: env.clientUrl,
      methods: ["GET", "POST", "PUT", "PATCH", "DELETE"]
    }
  });

  registerSocketServer(io);

  server.listen(env.port, () => {
    console.log(`StudySync API running on port ${env.port}`);
  });
};

startServer().catch((error) => {
  console.error("Failed to start server", error);
  process.exit(1);
});
