import { useEffect, useState } from "react";
import { ChartNoAxesCombined, Flame, Medal, TimerReset } from "lucide-react";
import { dashboardApi } from "../../api/dashboardApi";
import { ActivityChart } from "../../components/dashboard/ActivityChart";
import { Leaderboard } from "../../components/dashboard/Leaderboard";
import { Card } from "../../components/common/Card";
import { Skeleton } from "../../components/common/Skeleton";
import { StatCard } from "../../components/common/StatCard";
import { formatDateTime, formatMinutes } from "../../utils/format";

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const DashboardPage = () => {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const { data } = await dashboardApi.get();
        setDashboard(data);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <Skeleton key={index} className="h-40" />
          ))}
        </div>
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <Skeleton className="h-96" />
          <Skeleton className="h-96" />
        </div>
      </div>
    );
  }

  const weeklyData = weekdays.map((label, index) => ({
    label,
    minutes: dashboard.weeklyActivity.find((entry) => entry._id === index + 1)?.minutes || 0
  }));

  const recentHours = Array.from({ length: 24 }, (_, hour) => ({
    label: `${hour}:00`,
    minutes: dashboard.dailyActivity.find((entry) => entry._id === hour)?.minutes || 0
  }));

  return (
    <div className="space-y-6">
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Total Study Time"
          value={formatMinutes(dashboard.totals.totalStudyMinutes || 0)}
          hint="Tracked from completed synchronized sessions"
          icon={TimerReset}
        />
        <StatCard
          label="Sessions Completed"
          value={dashboard.totals.totalSessionsCompleted || 0}
          hint="A strong rhythm compounds into long-term retention"
          icon={ChartNoAxesCombined}
          accent="text-indigo-600 dark:text-sky-300"
        />
        <StatCard label="Current Streak" value={`${dashboard.streak} days`} hint="Daily momentum" icon={Flame} accent="text-orange-500 dark:text-peach" />
        <StatCard label="Badges Earned" value={dashboard.badges.length} hint="Consistency rewards" icon={Medal} accent="text-amber-500 dark:text-gold" />
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <ActivityChart title="Weekly Study Activity" data={weeklyData} />
        <Leaderboard users={dashboard.leaderboard} />
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <ActivityChart title="Today by Hour" data={recentHours} />
        <Card>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Recent sessions</h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">A quick view into your latest completed sessions.</p>
          <div className="mt-5 space-y-3">
            {dashboard.recentSessions.map((session) => (
              <div key={session._id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:!border-slate-800 dark:!bg-slate-900">
                <p className="font-medium text-slate-900 dark:text-white">{session.roomId?.roomName}</p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{formatDateTime(session.startTime)}</p>
                <p className="mt-2 text-sm text-indigo-600 dark:text-sky-300">{formatMinutes(session.duration)}</p>
              </div>
            ))}
          </div>
        </Card>
      </section>
    </div>
  );
};
