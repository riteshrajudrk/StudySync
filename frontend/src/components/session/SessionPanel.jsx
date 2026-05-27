import { Pause, Play, Square } from "lucide-react";
import { Button } from "../common/Button";
import { Card } from "../common/Card";
import { formatTimer } from "../../utils/format";

export const SessionPanel = ({
  sessionState,
  durationMode,
  setDurationMode,
  customDuration,
  setCustomDuration,
  onStart,
  onPause,
  onResume,
  onEnd
}) => {
  const remainingMs = sessionState?.remainingMs ?? 0;

  return (
    <Card className="relative overflow-hidden dark:!bg-slate-950">
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-r from-indigo-100/60 via-transparent to-sky-100/60 dark:from-indigo-500/12 dark:via-violet-500/8 dark:to-sky-500/10" />
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative min-w-0">
          <p className="text-sm uppercase tracking-[0.28em] text-slate-600 dark:text-slate-400">Session timer</p>
          <p className="mt-3 text-4xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">{formatTimer(remainingMs)}</p>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            {sessionState ? `${sessionState.mode} session in sync for every member` : "No active session yet"}
          </p>
        </div>

        {!sessionState ? (
          <div className="grid w-full gap-3 lg:max-w-sm">
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                className={`min-h-12 rounded-2xl px-4 py-3 text-sm transition ${durationMode === "pomodoro" ? "bg-indigo-600 text-white shadow-sm hover:bg-indigo-700 dark:bg-gradient-to-r dark:from-indigo-500 dark:to-sky-500 dark:text-slate-950 dark:shadow-[0_16px_36px_rgba(56,189,248,0.18)]" : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:!border-slate-800 dark:!bg-slate-900 dark:text-slate-200"}`}
                onClick={() => setDurationMode("pomodoro")}
              >
                Pomodoro 25m
              </button>
              <button
                type="button"
                className={`min-h-12 rounded-2xl px-4 py-3 text-sm transition ${durationMode === "custom" ? "bg-indigo-600 text-white shadow-sm hover:bg-indigo-700 dark:bg-gradient-to-r dark:from-indigo-500 dark:to-sky-500 dark:text-slate-950 dark:shadow-[0_16px_36px_rgba(56,189,248,0.18)]" : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:!border-slate-800 dark:!bg-slate-900 dark:text-slate-200"}`}
                onClick={() => setDurationMode("custom")}
              >
                Custom
              </button>
            </div>
            {durationMode === "custom" && (
              <input
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 dark:!border-slate-800 dark:!bg-slate-900 dark:text-white dark:focus:border-indigo-400 dark:focus:ring-indigo-400"
                type="number"
                min="5"
                max="180"
                value={customDuration}
                onChange={(event) => setCustomDuration(event.target.value)}
              />
            )}
            <Button onClick={onStart} className="w-full">
              Start session
            </Button>
          </div>
        ) : (
          <div className="grid w-full gap-3 sm:grid-cols-2 lg:w-auto">
            {sessionState.isPaused ? (
              <Button onClick={onResume} className="w-full gap-2">
                <Play className="h-4 w-4" />
                Resume
              </Button>
            ) : (
              <Button variant="secondary" onClick={onPause} className="w-full gap-2">
                <Pause className="h-4 w-4" />
                Pause
              </Button>
            )}
            <Button variant="danger" onClick={onEnd} className="w-full gap-2">
              <Square className="h-4 w-4" />
              End
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
};
