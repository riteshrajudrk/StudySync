import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema(
  {
    roomId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Room",
      required: true
    },
    participants: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
      }
    ],
    startedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    startTime: {
      type: Date,
      required: true
    },
    endTime: {
      type: Date,
      default: null
    },
    duration: {
      type: Number,
      default: 0
    },
    mode: {
      type: String,
      enum: ["pomodoro", "custom"],
      default: "pomodoro"
    },
    status: {
      type: String,
      enum: ["active", "paused", "completed", "cancelled"],
      default: "active"
    },
    targetDuration: {
      type: Number,
      required: true
    }
  },
  { timestamps: true }
);

export const Session = mongoose.model("Session", sessionSchema);
