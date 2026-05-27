const timers = new Map();

export const timerManager = {
  get(roomId) {
    return timers.get(roomId) || null;
  },

  start({ roomId, sessionId, startedBy, durationMinutes, mode }) {
    const now = Date.now();
    const timer = {
      roomId,
      sessionId,
      startedBy,
      mode,
      durationMinutes,
      targetDurationMs: durationMinutes * 60 * 1000,
      startedAt: now,
      pausedAt: null,
      pausedDurationMs: 0,
      isPaused: false
    };
    timers.set(roomId, timer);
    return timer;
  },

  pause(roomId) {
    const timer = timers.get(roomId);
    if (!timer || timer.isPaused) {
      return timer || null;
    }
    timer.isPaused = true;
    timer.pausedAt = Date.now();
    return timer;
  },

  resume(roomId) {
    const timer = timers.get(roomId);
    if (!timer || !timer.isPaused) {
      return timer || null;
    }
    timer.pausedDurationMs += Date.now() - timer.pausedAt;
    timer.pausedAt = null;
    timer.isPaused = false;
    return timer;
  },

  end(roomId) {
    const timer = timers.get(roomId);
    timers.delete(roomId);
    return timer || null;
  },

  getRemainingMs(roomId) {
    const timer = timers.get(roomId);
    if (!timer) {
      return 0;
    }
    const effectiveNow = timer.isPaused ? timer.pausedAt : Date.now();
    const elapsed = effectiveNow - timer.startedAt - timer.pausedDurationMs;
    return Math.max(timer.targetDurationMs - elapsed, 0);
  }
};
