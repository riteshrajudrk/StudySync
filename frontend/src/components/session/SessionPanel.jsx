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
    <Card>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0">
          <p className="text-sm uppercase tracking-[0.28em] text-appsecondary">Session timer</p>
          <p className="mt-3 text-4xl font-semibold text-apptext sm:text-5xl lg:text-6xl">{formatTimer(remainingMs)}</p>
          <p className="mt-2 text-sm text-appsecondary">
            {sessionState ? `${sessionState.mode} session in sync for every member` : "No active session yet"}
          </p>
        </div>

        {!sessionState ? (
          <div className="grid w-full gap-3 lg:max-w-sm">
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                className={`min-h-12 rounded-2xl px-4 py-3 text-sm ${durationMode === "pomodoro" ? "bg-blue-600 text-white dark:bg-brand-500" : "border border-appborder bg-appsurface text-appsecondary dark:bg-white/10 dark:text-slate-300"}`}
                onClick={() => setDurationMode("pomodoro")}
              >
                Pomodoro 25m
              </button>
              <button
                type="button"
                className={`min-h-12 rounded-2xl px-4 py-3 text-sm ${durationMode === "custom" ? "bg-blue-600 text-white dark:bg-brand-500" : "border border-appborder bg-appsurface text-appsecondary dark:bg-white/10 dark:text-slate-300"}`}
                onClick={() => setDurationMode("custom")}
              >
                Custom
              </button>
            </div>
            {durationMode === "custom" && (
              <input
                className="w-full rounded-2xl border border-appborder bg-appsurface px-4 py-3 text-apptext"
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
