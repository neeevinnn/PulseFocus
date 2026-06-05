import type { BlockedApp, TimerStatus } from "../types";

export function formatSeconds(totalSeconds: number): string {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safeSeconds / 60);
  const seconds = safeSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function getTimerProgress(remainingSeconds: number, selectedDuration: number): number {
  const totalSeconds = selectedDuration * 60;
  if (totalSeconds <= 0) {
    return 0;
  }
  return Math.min(100, Math.max(0, ((totalSeconds - remainingSeconds) / totalSeconds) * 100));
}

export function scoreFocusSession(
  durationMinutes: number,
  strictMode: boolean,
  activeBlockedApps: number
): number {
  const base = Math.max(10, Math.round(durationMinutes * 1.8));
  const strictBonus = strictMode ? 12 : 0;
  const shieldBonus = Math.min(activeBlockedApps * 4, 24);
  return base + strictBonus + shieldBonus;
}

export function getActiveBlockedApps(apps: BlockedApp[]): BlockedApp[] {
  return apps.filter((app) => app.blocked);
}

export function estimateRecoveredMinutes(apps: BlockedApp[]): number {
  return apps.reduce((total, app) => {
    if (!app.blocked) {
      return total;
    }
    return total + Math.max(0, app.todayMinutes - app.limitMinutes);
  }, 0);
}

export function getTimerStatusLabel(status: TimerStatus): string {
  switch (status) {
    case "running":
      return "Focus running";
    case "paused":
      return "Paused";
    case "complete":
      return "Session complete";
    default:
      return "Ready";
  }
}
