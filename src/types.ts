import type { LucideIcon } from "lucide-react";

export type ViewId =
  | "dashboard"
  | "focus"
  | "blocklist"
  | "rewards"
  | "insights"
  | "settings";

export type TimerStatus = "idle" | "running" | "paused" | "complete";

export interface NavigationItem {
  id: ViewId;
  label: string;
  icon: LucideIcon;
}

export interface BlockedApp {
  id: string;
  name: string;
  category: string;
  limitMinutes: number;
  todayMinutes: number;
  blocked: boolean;
  color: string;
}

export interface Reward {
  id: string;
  title: string;
  description: string;
  cost: number;
  claimed: boolean;
}

export interface FocusSession {
  id: string;
  durationMinutes: number;
  completedAt: string;
  mode: string;
  coinsEarned: number;
}

export interface ScheduleItem {
  id: string;
  time: string;
  title: string;
  durationMinutes: number;
  protectedApps: number;
}

export interface WeeklyFocusDay {
  day: string;
  focusMinutes: number;
  screenMinutes: number;
}

export interface SettingsState {
  dailyGoalMinutes: number;
  strictMode: boolean;
  notifications: boolean;
  emergencyUnlocks: number;
}

export interface AppState {
  activeView: ViewId;
  blockedApps: BlockedApp[];
  rewards: Reward[];
  sessions: FocusSession[];
  settings: SettingsState;
  selectedDuration: number;
  timerStatus: TimerStatus;
  remainingSeconds: number;
  activeMode: string;
  coins: number;
  streak: number;
  focusTodayMinutes: number;
}
