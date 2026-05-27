import { Router } from "express";
import { getRoomMessages } from "../controllers/messageController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.use(protect);
router.get("/:roomId", getRoomMessages);

export default router;
