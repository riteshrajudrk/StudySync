import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    password: {
      type: String,
      required: true
    },
    avatar: {
      type: String,
      default: ""
    },
    bio: {
      type: String,
      default: ""
    },
    studyHours: {
      type: Number,
      default: 0
    },
    streak: {
      type: Number,
      default: 0
    },
    totalSessionsCompleted: {
      type: Number,
      default: 0
    },
    lastActiveDate: {
      type: Date,
      default: null
    },
    badges: {
      type: [String],
      default: []
    }
  },
  { timestamps: true }
);

export const User = mongoose.model("User", userSchema);
