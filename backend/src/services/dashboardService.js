import mongoose from "mongoose";
import { Session } from "../models/Session.js";
import { User } from "../models/User.js";

export const buildDashboard = async (userId) => {
  const [totals, weeklyActivity, dailyActivity, leaderboard, recentSessions, user] = await Promise.all([
    Session.aggregate([
      { $match: { participants: new mongoose.Types.ObjectId(userId), status: "completed" } },
      {
        $group: {
          _id: null,
          totalStudyMinutes: { $sum: "$duration" },
          totalSessionsCompleted: { $sum: 1 }
        }
      }
    ]),
    Session.aggregate([
      {
        $match: {
          participants: new mongoose.Types.ObjectId(userId),
          startTime: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) },
          status: "completed"
        }
      },
      {
        $group: {
          _id: { $dayOfWeek: "$startTime" },
          minutes: { $sum: "$duration" }
        }
      },
      { $sort: { _id: 1 } }
    ]),
    Session.aggregate([
      {
        $match: {
          participants: new mongoose.Types.ObjectId(userId),
          startTime: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) },
          status: "completed"
        }
      },
      {
        $group: {
          _id: { $hour: "$startTime" },
          minutes: { $sum: "$duration" }
        }
      },
      { $sort: { _id: 1 } }
    ]),
    User.find().sort({ studyHours: -1, totalSessionsCompleted: -1 }).limit(10).select("-password"),
    Session.find({ participants: userId, status: "completed" })
      .populate("roomId", "roomName")
      .sort({ startTime: -1 })
      .limit(10),
    User.findById(userId).select("-password")
  ]);

  return {
    totals: totals[0] || { totalStudyMinutes: 0, totalSessionsCompleted: 0 },
    weeklyActivity,
    dailyActivity,
    leaderboard,
    recentSessions,
    streak: user?.streak || 0,
    badges: user?.badges || []
  };
};
