import { useEffect, useMemo } from "react";
import { initialState } from "./data/seed";
import { usePersistentState } from "./hooks/usePersistentState";
import { getActiveBlockedApps, scoreFocusSession } from "./lib/focus";
import type { AppState, SettingsState, ViewId } from "./types";
import { Sidebar } from "./components/Sidebar";
import { TopBar } from "./components/TopBar";
import {
  BlocklistView,
  DashboardView,
  FocusView,
  InsightsView,
  RewardsView,
  SettingsView
} from "./components/Views";

const STORAGE_KEY = "pulsefocus-state-v1";

function completeSessionState(state: AppState): AppState {
  const activeBlockedCount = getActiveBlockedApps(state.blockedApps).length;
  const coinsEarned = scoreFocusSession(
    state.selectedDuration,
    state.settings.strictMode,
    activeBlockedCount
  );
  const focusTodayMinutes = state.focusTodayMinutes + state.selectedDuration;
  const goalReachedBefore = state.focusTodayMinutes >= state.settings.dailyGoalMinutes;
  const goalReachedAfter = focusTodayMinutes >= state.settings.dailyGoalMinutes;

  return {
    ...state,
    timerStatus: "complete",
    remainingSeconds: 0,
    coins: state.coins + coinsEarned,
    focusTodayMinutes,
    streak: !goalReachedBefore && goalReachedAfter ? state.streak + 1 : state.streak,
    sessions: [
      {
        id: crypto.randomUUID(),
        durationMinutes: state.selectedDuration,
        completedAt: new Date().toISOString(),
        mode: state.activeMode,
        coinsEarned
      },
      ...state.sessions
    ].slice(0, 12)
  };
}

export default function App() {
  const [state, setState] = usePersistentState<AppState>(STORAGE_KEY, initialState);

  const activeBlockedApps = useMemo(() => getActiveBlockedApps(state.blockedApps), [state.blockedApps]);

  useEffect(() => {
    if (state.timerStatus !== "running") {
      return;
    }

    const timer = window.setInterval(() => {
      setState((current) => {
        if (current.timerStatus !== "running") {
          return current;
        }
        if (current.remainingSeconds <= 1) {
          return completeSessionState(current);
        }
        return {
          ...current,
          remainingSeconds: current.remainingSeconds - 1
        };
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [setState, state.timerStatus]);

  function changeView(view: ViewId) {
    setState((current) => ({ ...current, activeView: view }));
  }

  function selectDuration(duration: number) {
    setState((current) => ({
      ...current,
      selectedDuration: duration,
      remainingSeconds:
        current.timerStatus === "running" || current.timerStatus === "paused"
          ? current.remainingSeconds
          : duration * 60,
      timerStatus: current.timerStatus === "complete" ? "idle" : current.timerStatus
    }));
  }

  function selectMode(mode: string) {
    setState((current) => ({ ...current, activeMode: mode }));
  }

  function startSession() {
    setState((current) => ({
      ...current,
      activeView: "focus",
      timerStatus: "running",
      remainingSeconds:
        current.timerStatus === "paused" && current.remainingSeconds > 0
          ? current.remainingSeconds
          : current.selectedDuration * 60
    }));
  }

  function pauseSession() {
    setState((current) => ({
      ...current,
      timerStatus: current.timerStatus === "running" ? "paused" : "running"
    }));
  }

  function resetSession() {
    setState((current) => ({
      ...current,
      timerStatus: "idle",
      remainingSeconds: current.selectedDuration * 60
    }));
  }

  function toggleApp(id: string) {
    setState((current) => ({
      ...current,
      blockedApps: current.blockedApps.map((app) =>
        app.id === id ? { ...app, blocked: !app.blocked } : app
      )
    }));
  }

  function addApp(name: string) {
    setState((current) => {
      const exists = current.blockedApps.some(
        (app) => app.name.toLowerCase() === name.toLowerCase()
      );

      if (exists) {
        return current;
      }

      return {
        ...current,
        blockedApps: [
          ...current.blockedApps,
          {
            id: `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now()}`,
            name,
            category: "Custom",
            limitMinutes: 15,
            todayMinutes: 0,
            blocked: true,
            color: "#70e39b"
          }
        ]
      };
    });
  }

  function claimReward(id: string) {
    setState((current) => {
      const reward = current.rewards.find((item) => item.id === id);
      if (!reward || reward.claimed || current.coins < reward.cost) {
        return current;
      }

      return {
        ...current,
        coins: current.coins - reward.cost,
        rewards: current.rewards.map((item) =>
          item.id === id ? { ...item, claimed: true } : item
        )
      };
    });
  }

  function updateSettings(settings: Partial<SettingsState>) {
    setState((current) => ({
      ...current,
      settings: {
        ...current.settings,
        ...settings
      }
    }));
  }

  function resetDemo() {
    setState(initialState);
  }

  const actions = {
    onSelectDuration: selectDuration,
    onSelectMode: selectMode,
    onStart: startSession,
    onPause: pauseSession,
    onReset: resetSession,
    onToggleApp: toggleApp,
    onAddApp: addApp,
    onClaimReward: claimReward,
    onUpdateSettings: updateSettings,
    onResetDemo: resetDemo
  };

  const viewProps = { state, activeBlockedApps, actions };

  return (
    <div className="app-shell">
      <Sidebar activeView={state.activeView} onChangeView={changeView} />
      <main className="workspace">
        <TopBar streak={state.streak} coins={state.coins} onQuickStart={startSession} />
        {state.activeView === "dashboard" && <DashboardView {...viewProps} />}
        {state.activeView === "focus" && <FocusView {...viewProps} />}
        {state.activeView === "blocklist" && <BlocklistView {...viewProps} />}
        {state.activeView === "rewards" && <RewardsView {...viewProps} />}
        {state.activeView === "insights" && <InsightsView {...viewProps} />}
        {state.activeView === "settings" && <SettingsView {...viewProps} />}
      </main>
    </div>
  );
}
