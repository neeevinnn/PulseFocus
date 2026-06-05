import {
  BarChart3,
  Blocks,
  Clock3,
  Gauge,
  Gift,
  Settings,
  TimerReset
} from "lucide-react";
import type {
  AppState,
  BlockedApp,
  NavigationItem,
  Reward,
  ScheduleItem,
  WeeklyFocusDay
} from "../types";

export const navigationItems: NavigationItem[] = [
  { id: "dashboard", label: "Dashboard", icon: Gauge },
  { id: "focus", label: "Focus", icon: TimerReset },
  { id: "blocklist", label: "Blocklist", icon: Blocks },
  { id: "rewards", label: "Rewards", icon: Gift },
  { id: "insights", label: "Insights", icon: BarChart3 },
  { id: "settings", label: "Settings", icon: Settings }
];

export const focusDurations = [15, 25, 45, 60];

export const focusModes = ["Deep work", "Study", "Reading", "Reset"];

export const initialBlockedApps: BlockedApp[] = [
  {
    id: "instagram",
    name: "Instagram",
    category: "Social",
    limitMinutes: 18,
    todayMinutes: 41,
    blocked: true,
    color: "#ff8f70"
  },
  {
    id: "youtube",
    name: "YouTube",
    category: "Video",
    limitMinutes: 30,
    todayMinutes: 67,
    blocked: true,
    color: "#f6c86d"
  },
  {
    id: "x",
    name: "X",
    category: "Social",
    limitMinutes: 12,
    todayMinutes: 25,
    blocked: true,
    color: "#8bb8ff"
  },
  {
    id: "reddit",
    name: "Reddit",
    category: "Forums",
    limitMinutes: 20,
    todayMinutes: 34,
    blocked: false,
    color: "#70e39b"
  },
  {
    id: "discord",
    name: "Discord",
    category: "Chat",
    limitMinutes: 25,
    todayMinutes: 38,
    blocked: false,
    color: "#b6a1ff"
  }
];

export const initialRewards: Reward[] = [
  {
    id: "coffee",
    title: "Coffee break",
    description: "Unlock a guilt-free coffee after a protected session.",
    cost: 80,
    claimed: false
  },
  {
    id: "walk",
    title: "Outdoor walk",
    description: "Take 20 minutes outside after meeting the daily goal.",
    cost: 120,
    claimed: false
  },
  {
    id: "movie",
    title: "Movie night",
    description: "Save up for an intentional long-form entertainment block.",
    cost: 300,
    claimed: false
  }
];

export const weeklyFocus: WeeklyFocusDay[] = [
  { day: "Mon", focusMinutes: 82, screenMinutes: 298 },
  { day: "Tue", focusMinutes: 96, screenMinutes: 274 },
  { day: "Wed", focusMinutes: 72, screenMinutes: 321 },
  { day: "Thu", focusMinutes: 118, screenMinutes: 251 },
  { day: "Fri", focusMinutes: 104, screenMinutes: 238 },
  { day: "Sat", focusMinutes: 64, screenMinutes: 304 },
  { day: "Sun", focusMinutes: 42, screenMinutes: 286 }
];

export const scheduleItems: ScheduleItem[] = [
  {
    id: "morning",
    time: "09:30",
    title: "Deep work sprint",
    durationMinutes: 45,
    protectedApps: 4
  },
  {
    id: "study",
    time: "14:00",
    title: "Study block",
    durationMinutes: 60,
    protectedApps: 5
  },
  {
    id: "shutdown",
    time: "20:30",
    title: "Wind-down lock",
    durationMinutes: 90,
    protectedApps: 3
  }
];

export const initialState: AppState = {
  activeView: "dashboard",
  blockedApps: initialBlockedApps,
  rewards: initialRewards,
  sessions: [],
  settings: {
    dailyGoalMinutes: 120,
    strictMode: true,
    notifications: true,
    emergencyUnlocks: 2
  },
  selectedDuration: 25,
  timerStatus: "idle",
  remainingSeconds: 25 * 60,
  activeMode: "Deep work",
  coins: 160,
  streak: 6,
  focusTodayMinutes: 74
};

export const appUsageSummary = [
  { label: "Productive", minutes: 214, color: "#70e39b" },
  { label: "Neutral", minutes: 91, color: "#8bb8ff" },
  { label: "Distracting", minutes: 112, color: "#ff8f70" }
];

export const insightNotes = [
  "Social apps peak between 21:00 and 23:00.",
  "Focus sessions over 25 minutes earn 31% more completed minutes.",
  "Strict mode is most effective when scheduled before opening video apps."
];

export const statCards = [
  {
    label: "Screen time today",
    value: "5h 17m",
    delta: "-48m vs yesterday",
    icon: Clock3
  },
  {
    label: "Protected focus",
    value: "74m",
    delta: "+18m from goal pace",
    icon: TimerReset
  },
  {
    label: "Apps blocked",
    value: "3 active",
    delta: "12 unlocks prevented",
    icon: Blocks
  },
  {
    label: "Reward coins",
    value: "160",
    delta: "40 to next reward",
    icon: Gift
  }
];
