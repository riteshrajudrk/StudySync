import { Router } from "express";
import {
  createRoom,
  deleteRoom,
  getRoomById,
  getRooms,
  joinRoom,
  joinRoomByInviteCode,
  leaveRoom,
  regenerateInviteCode
} from "../controllers/roomController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.use(protect);
router.get("/", getRooms);
router.post("/", createRoom);
router.post("/join-by-code", joinRoomByInviteCode);
router.get("/:roomId", getRoomById);
router.post("/:roomId/join", joinRoom);
router.post("/:roomId/leave", leaveRoom);
router.patch("/:roomId/invite-code", regenerateInviteCode);
router.delete("/:roomId", deleteRoom);

export default router;
