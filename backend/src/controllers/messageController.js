import { asyncHandler } from "../utils/asyncHandler.js";
import { Message } from "../models/Message.js";

export const getRoomMessages = asyncHandler(async (req, res) => {
  const messages = await Message.find({ roomId: req.params.roomId })
    .populate("sender", "name avatar")
    .sort({ timestamp: 1 })
    .limit(200);

  res.json({ messages });
});
