import mongoose from "mongoose";

const roomSchema = new mongoose.Schema(
  {
    roomName: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      default: ""
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    members: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
      }
    ],
    maxParticipants: {
      type: Number,
      default: 10,
      min: 2,
      max: 100
    },
    inviteCode: {
      type: String,
      unique: true,
      required: true
    },
    tags: {
      type: [String],
      default: []
    },
    focusModeEnabled: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

export const Room = mongoose.model("Room", roomSchema);
