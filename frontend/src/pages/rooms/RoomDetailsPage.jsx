import { Copy, DoorOpen, RefreshCcw, Trash2, UserCheck2 } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import { messageApi } from "../../api/messageApi";
import { roomApi } from "../../api/roomApi";
import { sessionApi } from "../../api/sessionApi";
import { ChatPanel } from "../../components/chat/ChatPanel";
import { Button } from "../../components/common/Button";
import { Card } from "../../components/common/Card";
import { Loader } from "../../components/common/Loader";
import { SessionPanel } from "../../components/session/SessionPanel";
import { useAuth } from "../../context/AuthContext";
import { useSocket } from "../../context/SocketContext";
import { formatDateTime } from "../../utils/format";

export const RoomDetailsPage = () => {
  const navigate = useNavigate();
  const { roomId } = useParams();
  const { user } = useAuth();
  const { socket } = useSocket();
  const [room, setRoom] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sessionState, setSessionState] = useState(null);
  const [durationMode, setDurationMode] = useState("pomodoro");
  const [customDuration, setCustomDuration] = useState(45);
  const [typingUsers, setTypingUsers] = useState([]);

  const ownerId = room?.owner?._id || room?.owner?.id;
  const currentUserId = user?._id || user?.id;
  const isOwner = ownerId === currentUserId;

  useEffect(() => {
    let interval;

    const bootstrap = async () => {
      try {
        const [{ data: roomData }, { data: messagesData }, { data: sessionData }] = await Promise.all([
          roomApi.details(roomId),
          messageApi.list(roomId),
          sessionApi.getState(roomId)
        ]);
        setRoom(roomData.room);
        setMessages(messagesData.messages);
        setSessionState(sessionData.timer ? { ...sessionData.timer, remainingMs: sessionData.remainingMs } : null);
      } finally {
        setLoading(false);
      }
    };

    bootstrap();

    if (socket) {
      socket.emit("room:join", { roomId });

      socket.on("chat:new-message", (message) => setMessages((current) => [...current, message]));
      socket.on("chat:typing", ({ user: typingUser, isTyping }) => {
        setTypingUsers((current) =>
          isTyping
            ? Array.from(new Set([...current, typingUser.name]))
            : current.filter((name) => name !== typingUser.name)
        );
      });
      socket.on("room:participants", ({ participants }) => setRoom((current) => (current ? { ...current, members: participants } : current)));
      socket.on("session:state", (timer) => setSessionState(timer ? { ...timer } : null));
    }

    interval = setInterval(() => {
      setSessionState((current) => {
        if (!current || current.isPaused) {
          return current;
        }
        const nextRemaining = Math.max((current.remainingMs ?? 0) - 1000, 0);
        return { ...current, remainingMs: nextRemaining };
      });
    }, 1000);

    return () => {
      clearInterval(interval);
      if (socket) {
        socket.emit("room:leave", { roomId });
        socket.off("chat:new-message");
        socket.off("chat:typing");
        socket.off("room:participants");
        socket.off("session:state");
      }
    };
  }, [roomId, socket]);

  const handleStart = async () => {
    const durationMinutes = durationMode === "pomodoro" ? 25 : Number(customDuration);
    const { data } = await sessionApi.start(roomId, { mode: durationMode, durationMinutes });
    const nextState = { ...data.timer, remainingMs: data.timer.targetDurationMs };
    setSessionState(nextState);
    socket?.emit("session:started", { roomId });
    toast.success("Session started");
  };

  const handlePause = async () => {
    const { data } = await sessionApi.pause(roomId);
    setSessionState((current) => ({ ...current, ...data.timer }));
    socket?.emit("session:paused", { roomId });
  };

  const handleResume = async () => {
    const { data } = await sessionApi.resume(roomId);
    setSessionState((current) => ({ ...current, ...data.timer }));
    socket?.emit("session:resumed", { roomId });
  };

  const handleEnd = async () => {
    await sessionApi.end(roomId);
    setSessionState(null);
    socket?.emit("session:ended", { roomId });
    toast.success("Session completed");
  };

  const handleSendMessage = (message) => {
    socket?.emit("chat:message", { roomId, message });
  };

  const handleTyping = (isTyping) => {
    socket?.emit("chat:typing", { roomId, isTyping });
  };

  const handleLeave = async () => {
    await roomApi.leave(roomId);
    toast.success("You left the room");
    navigate("/rooms");
  };

  const handleDelete = async () => {
    await roomApi.delete(roomId);
    toast.success("Room deleted");
    navigate("/rooms");
  };

  const copyInviteCode = async () => {
    await navigator.clipboard.writeText(room.inviteCode);
    toast.success("Invite code copied");
  };

  const refreshInviteCode = async () => {
    const { data } = await roomApi.refreshInviteCode(roomId);
    setRoom((current) => ({ ...current, inviteCode: data.inviteCode }));
    toast.success("Invite code refreshed");
  };

  if (loading) {
    return <Loader text="Loading room..." />;
  }

  return (
    <div className="space-y-6 overflow-x-hidden">
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="min-w-0">
              <p className="text-sm uppercase tracking-[0.28em] text-slate-600 dark:text-slate-400">Study room</p>
              <h2 className="mt-3 break-words text-2xl font-semibold text-slate-900 dark:text-white sm:text-3xl">{room.roomName}</h2>
              <p className="mt-3 max-w-3xl text-slate-600 dark:text-slate-300">{room.description}</p>
              <div className="mt-5 flex flex-wrap gap-3 text-sm text-slate-600 dark:text-slate-400">
                <span>Owner: {room.owner?.name}</span>
                <span>Created: {formatDateTime(room.createdAt)}</span>
                <span>Invite: {room.inviteCode}</span>
              </div>
            </div>
            <div className="grid w-full gap-3 sm:grid-cols-2 lg:w-auto lg:grid-cols-2">
              <Button variant="secondary" onClick={copyInviteCode} className="w-full gap-2">
                <Copy className="h-4 w-4" />
                Copy code
              </Button>
              {isOwner && (
                <Button variant="ghost" onClick={refreshInviteCode} className="w-full gap-2">
                  <RefreshCcw className="h-4 w-4" />
                  Refresh code
                </Button>
              )}
              <Button variant="secondary" onClick={handleLeave} className="w-full gap-2">
                <DoorOpen className="h-4 w-4" />
                Leave
              </Button>
              {isOwner && (
                <Button variant="danger" onClick={handleDelete} className="w-full gap-2">
                  <Trash2 className="h-4 w-4" />
                  Delete
                </Button>
              )}
            </div>
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Participants</h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Live member list with presence-ready sockets and collaborative accountability.
          </p>
          <div className="mt-5 space-y-3">
            {room.members?.map((member) => (
              <div key={member._id || member.id} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 dark:!border-slate-800 dark:!bg-slate-900">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex min-w-0 items-center gap-3">
                    <img src={member.avatar} alt={member.name} className="h-10 w-10 shrink-0 rounded-2xl" />
                    <div className="min-w-0">
                      <p className="font-medium text-slate-900 dark:text-white">{member.name}</p>
                      <p className="truncate text-xs text-slate-400 dark:text-slate-500">{member.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 sm:justify-end">
                    <UserCheck2 className="h-4 w-4 shrink-0 text-indigo-600 dark:text-sky-300" />
                    <span>{member.studyHours?.toFixed?.(1) || "0.0"} hrs</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <SessionPanel
        sessionState={sessionState}
        durationMode={durationMode}
        setDurationMode={setDurationMode}
        customDuration={customDuration}
        setCustomDuration={setCustomDuration}
        onStart={handleStart}
        onPause={handlePause}
        onResume={handleResume}
        onEnd={handleEnd}
      />

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-[0.75fr_1.25fr]">
        <Card>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Focus mode checklist</h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Small prompts that keep the room intentional.</p>
          <div className="mt-5 space-y-3">
            {[
              "Set your target for this session",
              "Mute non-essential notifications",
              "Share one accountability update in chat",
              "Review progress before ending the timer"
            ].map((item) => (
              <label key={item} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600 dark:!border-slate-800 dark:!bg-slate-900 dark:text-slate-200">
                <input type="checkbox" />
                <span>{item}</span>
              </label>
            ))}
          </div>
        </Card>

        <ChatPanel messages={messages} typingUsers={typingUsers} onSend={handleSendMessage} onTyping={handleTyping} />
      </section>
    </div>
  );
};
