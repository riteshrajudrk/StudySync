import { Clock3, Crown, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { formatRelative } from "../../utils/format";
import { Button } from "../common/Button";
import { Card } from "../common/Card";

export const RoomCard = ({ room, onJoin }) => (
  <Card className="flex h-full min-w-0 flex-col overflow-hidden shadow-md transition-all hover:-translate-y-1 hover:shadow-lg dark:!border-slate-800 dark:!bg-slate-950 dark:hover:translate-y-0">
    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0">
        <h3 className="break-words text-lg font-semibold text-slate-900 dark:text-white">{room.roomName}</h3>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{room.description || "No description provided yet."}</p>
      </div>
      {room.focusModeEnabled && <span className="w-fit rounded-full bg-indigo-50 px-3 py-1 text-xs text-indigo-600 dark:border dark:border-indigo-400/20 dark:bg-indigo-400/10 dark:text-sky-100">Focus mode</span>}
    </div>

    <div className="mt-5 grid gap-3 text-sm text-slate-600 dark:text-slate-200">
      <div className="flex items-center gap-2">
        <Crown className="h-4 w-4 text-amber-500 dark:text-gold" />
        <span>{room.owner?.name}</span>
      </div>
      <div className="flex items-center gap-2">
        <Users className="h-4 w-4 text-blue-600 dark:text-sky-300" />
        <span>
          {room.members?.length}/{room.maxParticipants} participants
        </span>
      </div>
      <div className="flex items-center gap-2">
        <Clock3 className="h-4 w-4 text-orange-500 dark:text-peach" />
        <span>Created {formatRelative(room.createdAt)}</span>
      </div>
    </div>

    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
      <Button onClick={() => onJoin(room._id)} className="w-full flex-1">
        Join
      </Button>
      <Link
        to={`/rooms/${room._id}`}
        className="flex w-full flex-1 items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-900 transition hover:bg-slate-50 dark:!border-slate-800 dark:!bg-slate-900 dark:text-white dark:hover:!bg-slate-800"
      >
        View
      </Link>
    </div>
  </Card>
);
