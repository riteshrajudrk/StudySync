import { Router } from "express";
import {
  endSession,
  getSessionState,
  pauseSession,
  resumeSession,
  startSession
} from "../controllers/sessionController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.use(protect);
router.get("/:roomId/state", getSessionState);
router.post("/:roomId/start", startSession);
router.post("/:roomId/pause", pauseSession);
router.post("/:roomId/resume", resumeSession);
router.post("/:roomId/end", endSession);

export default router;
