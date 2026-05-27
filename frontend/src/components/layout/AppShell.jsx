import { Bell, LayoutDashboard, LogOut, Menu, MoonStar, Search, SunMedium, UserRound, X } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import { Button } from "../common/Button";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/rooms", label: "Study Rooms", icon: Search },
  { to: "/profile", label: "Profile", icon: UserRound }
];

export const AppShell = ({ children }) => {
  const { logout, user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const closeSidebar = () => setIsSidebarOpen(false);

  const sidebarContent = (
    <>
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="rounded-2xl bg-indigo-600 p-3 text-sm font-semibold text-white dark:bg-gradient-to-br dark:from-indigo-400 dark:via-violet-300 dark:to-sky-300 dark:text-slate-950">SS</div>
          <div className="min-w-0">
            <h1 className="text-lg font-semibold text-slate-900 dark:text-white sm:text-xl">StudySync</h1>
            <p className="text-sm text-slate-600 dark:text-slate-400">Focused study rooms</p>
          </div>
        </div>
        <button
          type="button"
          onClick={closeSidebar}
          className="rounded-2xl p-2 text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/72 lg:hidden"
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="mt-6 grid gap-2">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={closeSidebar}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition ${
                isActive
                  ? "bg-indigo-100 text-indigo-700 dark:!bg-indigo-600 dark:!text-white dark:ring-1 dark:ring-indigo-400/35 dark:shadow-[0_14px_30px_rgba(79,70,229,0.32)]"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:!bg-slate-800 dark:hover:text-slate-100"
              }`
            }
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-6 rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:!border-slate-800 dark:!bg-slate-950">
        <p className="text-sm text-slate-600 dark:text-slate-400">Current streak</p>
        <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">{user?.streak || 0} days</p>
        <p className="mt-2 text-xs text-slate-400 dark:text-slate-500">Stay accountable with shared timers and live rooms.</p>
      </div>

      <div className="mt-auto grid gap-3 pt-6 lg:pt-8">
        <Button variant="secondary" onClick={toggleTheme} className="w-full min-w-0 justify-start gap-2 overflow-hidden dark:!border-slate-800 dark:!bg-slate-900 dark:!text-slate-100 dark:hover:!bg-slate-800">
          {theme === "dark" ? <SunMedium className="h-4 w-4 shrink-0" /> : <MoonStar className="h-4 w-4 shrink-0" />}
          <span className="truncate">Toggle {theme === "dark" ? "Light" : "Dark"} Theme</span>
        </Button>
        <Button variant="ghost" className="w-full min-w-0 justify-start gap-2 overflow-hidden dark:!text-slate-200 dark:hover:!bg-slate-800 dark:hover:!text-white">
          <Bell className="h-4 w-4 shrink-0" />
          <span className="truncate">Notifications</span>
        </Button>
        <Button variant="danger" onClick={logout} className="w-full min-w-0 justify-start gap-2 overflow-hidden">
          <LogOut className="h-4 w-4 shrink-0" />
          <span className="truncate">Logout</span>
        </Button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen overflow-x-hidden bg-app-gradient">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:gap-6 lg:px-8">
        <header className="light-panel flex items-center justify-between rounded-[24px] border border-slate-200 bg-white px-4 py-4 dark:!border-slate-800 dark:!bg-slate-950 lg:hidden">
          <div className="min-w-0">
            <h1 className="text-lg font-semibold text-slate-900 dark:text-white">StudySync</h1>
            <p className="text-sm text-slate-600 dark:text-slate-400">Focused study rooms</p>
          </div>
          <button
            type="button"
            onClick={() => setIsSidebarOpen(true)}
            className="rounded-2xl border border-slate-200 bg-white p-3 text-slate-900 transition hover:bg-slate-100 dark:!border-slate-800 dark:!bg-slate-900 dark:text-white dark:hover:!bg-slate-800"
            aria-label="Open sidebar"
          >
            <Menu className="h-5 w-5" />
          </button>
        </header>

        {isSidebarOpen && <div className="fixed inset-0 z-40 bg-appoverlay/40 backdrop-blur-sm dark:bg-slate-950/82 lg:hidden" onClick={closeSidebar} />}

        <aside
          className={`light-panel fixed inset-y-0 left-0 z-50 flex w-[84vw] max-w-xs flex-col overflow-y-auto border-r border-slate-200 bg-white p-5 transition-transform duration-300 dark:!border-slate-800 dark:!bg-slate-950 lg:static lg:z-auto lg:h-[calc(100vh-2rem)] lg:w-72 lg:translate-x-0 lg:rounded-[28px] lg:border lg:bg-white dark:lg:!bg-slate-950 ${
            isSidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {sidebarContent}
        </aside>

        <main className="min-w-0 flex-1">
          <div className="light-panel rounded-[24px] border border-slate-200 bg-white p-4 shadow-sm dark:!border-slate-800 dark:!bg-slate-950 sm:p-5 lg:rounded-[28px] lg:p-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};
