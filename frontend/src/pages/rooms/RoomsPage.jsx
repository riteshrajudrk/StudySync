import { Search, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { roomApi } from "../../api/roomApi";
import { Button } from "../../components/common/Button";
import { EmptyState } from "../../components/common/EmptyState";
import { Skeleton } from "../../components/common/Skeleton";
import { CreateRoomModal } from "../../components/rooms/CreateRoomModal";
import { RoomCard } from "../../components/rooms/RoomCard";
import { useDebounce } from "../../hooks/useDebounce";

export const RoomsPage = () => {
  const navigate = useNavigate();
  const [rooms, setRooms] = useState([]);
  const [query, setQuery] = useState("");
  const [inviteCode, setInviteCode] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const debouncedQuery = useDebounce(query);

  const loadRooms = async () => {
    setLoading(true);
    try {
      const { data } = await roomApi.list(debouncedQuery);
      setRooms(data.rooms);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRooms();
  }, [debouncedQuery]);

  const handleJoin = async (roomId) => {
    await roomApi.join(roomId);
    toast.success("Joined room");
    navigate(`/rooms/${roomId}`);
  };

  const handleJoinByCode = async () => {
    const { data } = await roomApi.joinByCode(inviteCode);
    toast.success("Joined with invite code");
    navigate(`/rooms/${data.room._id}`);
  };

  return (
    <div className="space-y-6 overflow-x-hidden">
      <section className="rounded-3xl bg-white p-4 shadow-sm dark:!border dark:!border-slate-800 dark:!bg-slate-950 sm:p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-slate-600 dark:text-slate-400">Study rooms</p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white sm:text-3xl">Discover or create your next focused session</h2>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => setShowModal(true)} className="w-full gap-2 sm:w-auto">
            <Sparkles className="h-4 w-4" />
            New room
          </Button>
        </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="rounded-3xl bg-white p-4 shadow-sm dark:!border dark:!border-slate-800 dark:!bg-slate-950">
          <div className="flex items-center gap-3 rounded-2xl border border-slate-300 bg-white px-4 py-3 dark:!border-slate-800 dark:!bg-slate-900">
            <Search className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" />
            <input
              className="w-full bg-transparent text-slate-900 outline-none placeholder:text-slate-400 dark:text-white dark:placeholder:text-slate-500"
              placeholder="Search rooms by topic, goal, or description"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
        </div>

        <div className="rounded-3xl bg-white p-4 shadow-sm dark:!border dark:!border-slate-800 dark:!bg-slate-950">
          <p className="text-sm text-slate-600 dark:text-slate-400">Join via invite code</p>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row">
            <input
              className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 uppercase placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 dark:!border-slate-800 dark:!bg-slate-900 dark:text-white dark:placeholder:text-slate-500 sm:flex-1"
              placeholder="ABC12345"
              value={inviteCode}
              onChange={(event) => setInviteCode(event.target.value.toUpperCase())}
            />
            <Button onClick={handleJoinByCode} className="w-full sm:w-auto">
              Join
            </Button>
          </div>
        </div>
      </section>

      {loading ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }, (_, index) => (
            <Skeleton key={index} className="h-72" />
          ))}
        </div>
      ) : rooms.length === 0 ? (
        <EmptyState title="No rooms matched your search" description="Try a new keyword or create the first room for your topic." />
      ) : (
        <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {rooms.map((room) => (
            <RoomCard key={room._id} room={room} onJoin={handleJoin} />
          ))}
        </section>
      )}

      {showModal && (
        <CreateRoomModal
          onCreated={(room) => {
            setRooms((current) => [room, ...current]);
          }}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
};
