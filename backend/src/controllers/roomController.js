import { StatusCodes } from "http-status-codes";
import { v4 as uuidv4 } from "uuid";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { Room } from "../models/Room.js";

const roomPopulate = [
  { path: "owner", select: "name email avatar studyHours streak" },
  { path: "members", select: "name email avatar studyHours streak" }
];

export const getRooms = asyncHandler(async (req, res) => {
  const search = req.query.search?.trim();
  const filter = search
    ? {
        $or: [
          { roomName: { $regex: search, $options: "i" } },
          { description: { $regex: search, $options: "i" } }
        ]
      }
    : {};

  const rooms = await Room.find(filter).populate(roomPopulate).sort({ createdAt: -1 });
  res.json({ rooms });
});

export const createRoom = asyncHandler(async (req, res) => {
  const { roomName, description, maxParticipants, tags, focusModeEnabled } = req.body;
  const room = await Room.create({
    roomName,
    description,
    owner: req.user._id,
    members: [req.user._id],
    maxParticipants,
    tags,
    focusModeEnabled,
    inviteCode: uuidv4().slice(0, 8).toUpperCase()
  });

  const populatedRoom = await Room.findById(room._id).populate(roomPopulate);
  res.status(StatusCodes.CREATED).json({ room: populatedRoom });
});

export const getRoomById = asyncHandler(async (req, res) => {
  const room = await Room.findById(req.params.roomId).populate(roomPopulate);
  if (!room) {
    throw new ApiError(StatusCodes.NOT_FOUND, "Room not found");
  }

  res.json({ room });
});

export const joinRoom = asyncHandler(async (req, res) => {
  const room = await Room.findById(req.params.roomId);
  if (!room) {
    throw new ApiError(StatusCodes.NOT_FOUND, "Room not found");
  }

  const isMember = room.members.some((member) => member.toString() === req.user._id.toString());
  if (isMember) {
    const populated = await Room.findById(room._id).populate(roomPopulate);
    return res.json({ room: populated });
  }

  if (room.members.length >= room.maxParticipants) {
    throw new ApiError(StatusCodes.BAD_REQUEST, "Room is full");
  }

  room.members.push(req.user._id);
  await room.save();

  const populated = await Room.findById(room._id).populate(roomPopulate);
  res.json({ room: populated });
});

export const joinRoomByInviteCode = asyncHandler(async (req, res) => {
  const room = await Room.findOne({ inviteCode: req.body.inviteCode });
  if (!room) {
    throw new ApiError(StatusCodes.NOT_FOUND, "Invite code is invalid");
  }
  req.params.roomId = room._id.toString();
  return joinRoom(req, res);
});

export const leaveRoom = asyncHandler(async (req, res) => {
  const room = await Room.findById(req.params.roomId);
  if (!room) {
    throw new ApiError(StatusCodes.NOT_FOUND, "Room not found");
  }

  room.members = room.members.filter((member) => member.toString() !== req.user._id.toString());

  if (room.members.length === 0) {
    await room.deleteOne();
    return res.json({ message: "Room closed because all members left" });
  }

  if (room.owner.toString() === req.user._id.toString() && room.members.length > 0) {
    room.owner = room.members[0];
  }

  await room.save();
  res.json({ message: "Left room successfully" });
});

export const deleteRoom = asyncHandler(async (req, res) => {
  const room = await Room.findById(req.params.roomId);
  if (!room) {
    throw new ApiError(StatusCodes.NOT_FOUND, "Room not found");
  }
  if (room.owner.toString() !== req.user._id.toString()) {
    throw new ApiError(StatusCodes.FORBIDDEN, "Only the room owner can delete the room");
  }

  await room.deleteOne();
  res.json({ message: "Room deleted successfully" });
});

export const regenerateInviteCode = asyncHandler(async (req, res) => {
  const room = await Room.findById(req.params.roomId);
  if (!room) {
    throw new ApiError(StatusCodes.NOT_FOUND, "Room not found");
  }
  if (room.owner.toString() !== req.user._id.toString()) {
    throw new ApiError(StatusCodes.FORBIDDEN, "Only the room owner can refresh the invite code");
  }

  room.inviteCode = uuidv4().slice(0, 8).toUpperCase();
  await room.save();
  res.json({ inviteCode: room.inviteCode });
});
