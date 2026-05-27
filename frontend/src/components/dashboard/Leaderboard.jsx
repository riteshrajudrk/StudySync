import { Crown } from "lucide-react";
import { Card } from "../common/Card";

export const Leaderboard = ({ users = [] }) => (
  <Card className="dark:!bg-slate-950">
    <div className="flex items-center gap-3">
      <div className="rounded-2xl bg-amber-100 p-3 text-amber-600 dark:border dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-200">
        <Crown className="h-5 w-5" />
      </div>
      <div>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Leaderboard</h3>
        <p className="text-sm text-slate-600 dark:text-slate-400">Most active learners this week</p>
      </div>
    </div>
    <div className="mt-5 space-y-3">
      {users.map((user, index) => (
        <div key={user._id} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 dark:!border-slate-800 dark:!bg-slate-900">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <span className="w-6 shrink-0 text-sm text-slate-400 dark:text-slate-500">{index + 1}</span>
              <img src={user.avatar} alt={user.name} className="h-10 w-10 shrink-0 rounded-2xl" />
              <div className="min-w-0">
                <p className="truncate font-medium text-slate-900 dark:text-white">{user.name}</p>
                <p className="text-xs text-slate-400 dark:text-slate-500">{user.totalSessionsCompleted} sessions completed</p>
              </div>
            </div>
            <p className="text-sm text-indigo-600 dark:text-sky-300 sm:text-right">{user.studyHours.toFixed(1)} hrs</p>
          </div>
        </div>
      ))}
    </div>
  </Card>
);
