import { Outlet } from "react-router-dom";

export const AuthLayout = () => (
  <div className="min-h-screen overflow-hidden bg-app-gradient">
    <div className="mx-auto grid min-h-screen max-w-7xl items-center gap-8 px-4 py-8 sm:px-6 sm:py-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12 lg:px-8">
      <section className="light-panel relative rounded-[28px] border border-appborder bg-appcard p-6 dark:border-slate-800/70 dark:bg-slate-950/62 dark:shadow-panel dark:backdrop-blur-2xl sm:rounded-[36px] sm:p-8 lg:p-12">
        <div className="absolute inset-0 bg-grid bg-[size:32px_32px] opacity-20" />
        <div className="relative">
          <span className="rounded-full border border-appborder bg-appmutedsurface px-3 py-1 text-xs uppercase tracking-[0.28em] text-appsecondary">
            Collaborative Study Rooms
          </span>
          <h1 className="mt-6 max-w-2xl text-3xl font-semibold leading-tight text-apptext sm:text-4xl lg:text-6xl">
            Focus deeper with real-time accountability built for serious learners.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-appsecondary sm:text-lg sm:leading-8">
            StudySync blends shared Pomodoro sessions, live rooms, message history, and streak analytics into one calm
            environment designed for exams and interviews.
          </p>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
            {[
              ["25m", "Built-in Pomodoro"],
              ["Live", "Room presence + chat"],
              ["7d", "Weekly activity tracking"]
            ].map(([value, label]) => (
              <div key={label} className="rounded-3xl border border-appborder bg-appmutedsurface p-5">
                <p className="text-2xl font-semibold text-apptext">{value}</p>
                <p className="mt-2 text-sm text-appsecondary">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section>
        <Outlet />
      </section>
    </div>
  </div>
);
