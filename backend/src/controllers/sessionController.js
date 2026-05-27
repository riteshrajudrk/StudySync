import { StatusCodes } from "http-status-codes";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { Session } from "../models/Session.js";
import { Room } from "../models/Room.js";
import { User } from "../models/User.js";
import { timerManager } from "../services/timerManager.js";

const updateUserStats = async (participants, durationMinutes) => {
  const today = new Date();

  await Promise.all(
    participants.map(async (participantId) => {
      const user = await User.findById(participantId);
      if (!user) {
        return;
      }

      user.studyHours += durationMinutes / 60;
      user.totalSessionsCompleted += 1;

      const lastActive = user.lastActiveDate ? new Date(user.lastActiveDate) : null;
      const lastDay = lastActive ? new Date(lastActive.toDateString()) : null;
      const currentDay = new Date(today.toDateString());

      if (!lastDay) {
        user.streak = 1;
      } else {
        const diffDays = Math.round((currentDay - lastDay) / (24 * 60 * 60 * 1000));
        if (diffDays === 1) {
          user.streak += 1;
        } else if (diffDays > 1) {
          user.streak = 1;
        }
      }

      user.lastActiveDate = today;

      const badges = new Set(user.badges);
      if (user.streak >= 3) badges.add("Consistency Starter");
      if (user.streak >= 7) badges.add("Weekly Warrior");
      if (user.studyHours >= 25) badges.add("Deep Focus");
      user.badges = Array.from(badges);

      await user.save();
    })
  );
};

export const startSession = asyncHandler(async (req, res) => {
  const { mode = "pomodoro", durationMinutes = 25 } = req.body;
  const room = await Room.findById(req.params.roomId);

  if (!room) {
    throw new ApiError(StatusCodes.NOT_FOUND, "Room not found");
  }

  const session = await Session.create({
    roomId: room._id,
    participants: room.members,
    startedBy: req.user._id,
    startTime: new Date(),
    targetDuration: durationMinutes,
    mode,
    status: "active"
  });

  const timer = timerManager.start({
    roomId: room._id.toString(),
    sessionId: session._id.toString(),
    startedBy: req.user._id.toString(),
    durationMinutes,
    mode
  });

  res.status(StatusCodes.CREATED).json({ session, timer });
});

export const pauseSession = asyncHandler(async (req, res) => {
  const timer = timerManager.pause(req.params.roomId);
  if (!timer) {
    throw new ApiError(StatusCodes.NOT_FOUND, "No active timer found");
  }

  await Session.findByIdAndUpdate(timer.sessionId, { status: "paused" });
  res.json({ timer });
});

export const resumeSession = asyncHandler(async (req, res) => {
  const timer = timerManager.resume(req.params.roomId);
  if (!timer) {
    throw new ApiError(StatusCodes.NOT_FOUND, "No paused timer found");
  }

  await Session.findByIdAndUpdate(timer.sessionId, { status: "active" });
  res.json({ timer });
});

export const endSession = asyncHandler(async (req, res) => {
  const timer = timerManager.end(req.params.roomId);
  if (!timer) {
    throw new ApiError(StatusCodes.NOT_FOUND, "No active timer found");
  }

  const endTime = new Date();
  const elapsedMinutes = Math.max(
    Math.round(
      (endTime.getTime() - timer.startedAt - timer.pausedDurationMs - (timer.isPaused ? endTime.getTime() - timer.pausedAt : 0)) /
        (60 * 1000)
    ),
    0
  );

  const session = await Session.findByIdAndUpdate(
    timer.sessionId,
    {
      endTime,
      duration: elapsedMinutes,
      status: "completed"
    },
    { new: true }
  );

  await updateUserStats(session.participants, elapsedMinutes);

  res.json({ session });
});

export const getSessionState = asyncHandler(async (req, res) => {
  const timer = timerManager.get(req.params.roomId);
  if (!timer) {
    return res.json({ timer: null, remainingMs: 0 });
  }

  res.json({
    timer,
    remainingMs: timerManager.getRemainingMs(req.params.roomId)
  });
});
