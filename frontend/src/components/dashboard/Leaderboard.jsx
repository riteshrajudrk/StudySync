import { Crown } from "lucide-react";
import { Card } from "../common/Card";

export const Leaderboard = ({ users = [] }) => (
  <Card>
    <div className="flex items-center gap-3">
      <div className="rounded-2xl bg-amber-100 p-3 text-amber-600 dark:bg-gold/20 dark:text-gold">
        <Crown className="h-5 w-5" />
      </div>
      <div>
        <h3 className="text-lg font-semibold text-apptext">Leaderboard</h3>
        <p className="text-sm text-appsecondary">Most active learners this week</p>
      </div>
    </div>
    <div className="mt-5 space-y-3">
      {users.map((user, index) => (
        <div key={user._id} className="rounded-2xl bg-appmutedsurface px-4 py-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <span className="w-6 shrink-0 text-sm text-appmuted">{index + 1}</span>
              <img src={user.avatar} alt={user.name} className="h-10 w-10 shrink-0 rounded-2xl" />
              <div className="min-w-0">
                <p className="truncate font-medium text-apptext">{user.name}</p>
                <p className="text-xs text-appmuted">{user.totalSessionsCompleted} sessions completed</p>
              </div>
            </div>
            <p className="text-sm text-indigo-600 dark:text-mint sm:text-right">{user.studyHours.toFixed(1)} hrs</p>
          </div>
        </div>
      ))}
    </div>
  </Card>
);
