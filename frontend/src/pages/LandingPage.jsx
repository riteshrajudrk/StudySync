import { ArrowRight, AudioLines, BrainCircuit, ChartColumnIncreasing, ShieldCheck, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";

const features = [
  {
    icon: UsersRound,
    title: "Live study rooms",
    description: "Collaborate with peers in focused rooms built around goals, session structure, and accountability."
  },
  {
    icon: AudioLines,
    title: "Synchronized timers",
    description: "Run shared Pomodoro and custom sessions so everyone stays aligned without manual coordination."
  },
  {
    icon: ChartColumnIncreasing,
    title: "Analytics dashboard",
    description: "See streaks, total study time, top performers, and session history in one premium command center."
  },
  {
    icon: BrainCircuit,
    title: "Deep focus design",
    description: "A clean interface, optional focus mode, and fewer distractions help you keep studying longer."
  },
  {
    icon: ShieldCheck,
    title: "Production-ready auth",
    description: "Secure JWT authentication, protected routes, and real backend persistence are built in from day one."
  }
];

export const LandingPage = () => (
  <div className="min-h-screen overflow-x-hidden bg-app-gradient text-apptext">
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <header className="light-panel flex flex-col gap-4 rounded-[24px] border border-appborder bg-appcard px-4 py-4 dark:border-slate-800/70 dark:bg-slate-950/62 dark:shadow-panel dark:backdrop-blur-2xl sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div>
          <p className="text-xl font-semibold">StudySync</p>
          <p className="text-sm text-appsecondary">Collaborative Study Room Platform</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link to="/login" className="rounded-2xl px-4 py-2 text-center text-sm text-appsecondary transition hover:bg-slate-100 dark:hover:bg-slate-800/72">
            Log in
          </Link>
          <Link to="/register" className="rounded-2xl bg-blue-600 px-4 py-2 text-center text-sm font-medium text-white transition hover:bg-blue-700 dark:bg-gradient-to-r dark:from-indigo-500 dark:to-sky-500 dark:text-slate-950 dark:hover:from-indigo-400 dark:hover:to-sky-400">
            Get started
          </Link>
        </div>
      </header>

      <section className="grid gap-8 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <span className="rounded-full border border-appborder bg-appmutedsurface px-3 py-1 text-xs uppercase tracking-[0.28em] text-appsecondary">
            Premium study workflow
          </span>
          <h1 className="mt-6 text-4xl font-semibold leading-tight sm:text-5xl lg:text-7xl">
            Built for focused exam prep, interview sprints, and accountability that sticks.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-appsecondary sm:text-lg sm:leading-8">
            Create rooms, invite peers, launch synchronized sessions, and watch consistency compound through streaks,
            leaderboards, and activity insights.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <Link
              to="/register"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700 dark:bg-gradient-to-r dark:from-indigo-500 dark:to-sky-500 dark:text-slate-950 dark:hover:from-indigo-400 dark:hover:to-sky-400"
            >
              Start studying
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/login" className="rounded-2xl border border-appborder bg-appsurface px-5 py-3 text-center text-appsecondary transition hover:bg-slate-50 dark:border-slate-800/70 dark:bg-slate-900/68 dark:hover:bg-slate-800/72">
              Explore dashboard
            </Link>
          </div>
        </div>

        <div className="light-panel rounded-[28px] border border-appborder bg-appcard p-5 dark:border-slate-800/70 dark:bg-slate-950/62 dark:shadow-panel dark:backdrop-blur-2xl sm:rounded-[36px] sm:p-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {[
              ["Focus rooms", "Shared presence, timer sync, and persistent chat"],
              ["Leaderboard", "Recognize the most consistent learners"],
              ["Study streaks", "Motivate daily progress with badge milestones"],
              ["Responsive UI", "Smooth on mobile, tablet, and desktop"]
            ].map(([title, desc]) => (
              <div key={title} className="rounded-3xl border border-appborder bg-appmutedsurface p-5">
                <p className="font-semibold text-apptext">{title}</p>
                <p className="mt-2 text-sm leading-6 text-appsecondary">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 pb-16 md:grid-cols-2 xl:grid-cols-5">
        {features.map(({ icon: Icon, title, description }) => (
          <div key={title} className="light-panel rounded-[30px] border border-appborder bg-appcard p-6 dark:border-slate-800/70 dark:bg-slate-950/62 dark:shadow-panel dark:backdrop-blur-2xl">
            <div className="inline-flex rounded-2xl bg-indigo-50 p-3 text-indigo-600 dark:border dark:border-indigo-400/20 dark:bg-indigo-400/10 dark:text-sky-200">
              <Icon className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-lg font-semibold">{title}</h3>
            <p className="mt-3 text-sm leading-6 text-appsecondary">{description}</p>
          </div>
        ))}
      </section>
    </div>
  </div>
);
