import { Bell, LockKeyhole, RotateCcw, SlidersHorizontal, Target } from "lucide-react";
import { appUsageSummary, insightNotes, statCards, weeklyFocus } from "../data/seed";
import { estimateRecoveredMinutes } from "../lib/focus";
import type { AppState, BlockedApp, Reward, SettingsState } from "../types";
import { AppUsageList } from "./AppUsageList";
import { BlocklistPanel } from "./BlocklistPanel";
import { FocusTimer } from "./FocusTimer";
import { MetricCard } from "./MetricCard";
import { RewardPanel } from "./RewardPanel";
import { ScheduleRail } from "./ScheduleRail";
import { ScreenTimeChart } from "./ScreenTimeChart";

interface SharedActions {
  onSelectDuration: (duration: number) => void;
  onSelectMode: (mode: string) => void;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  onToggleApp: (id: string) => void;
  onAddApp: (name: string) => void;
  onClaimReward: (id: string) => void;
  onUpdateSettings: (settings: Partial<SettingsState>) => void;
  onResetDemo: () => void;
}

interface ViewProps {
  state: AppState;
  activeBlockedApps: BlockedApp[];
  actions: SharedActions;
}

export function DashboardView({ state, activeBlockedApps, actions }: ViewProps) {
  const recoveredMinutes = estimateRecoveredMinutes(state.blockedApps);

  return (
    <div className="dashboard-grid">
      <div className="main-column">
        <div className="metrics-grid">
          {statCards.map((card) => (
            <MetricCard key={card.label} {...card} />
          ))}
        </div>

        <div className="split-grid">
          <FocusTimer
            selectedDuration={state.selectedDuration}
            remainingSeconds={state.remainingSeconds}
            status={state.timerStatus}
            activeMode={state.activeMode}
            activeBlockedCount={activeBlockedApps.length}
            onSelectDuration={actions.onSelectDuration}
            onSelectMode={actions.onSelectMode}
            onStart={actions.onStart}
            onPause={actions.onPause}
            onReset={actions.onReset}
          />
          <section className="panel challenge-panel">
            <div className="panel-header">
              <div>
                <span className="eyebrow">Daily challenge</span>
                <h2>Win the afternoon</h2>
              </div>
              <span className="coin-balance">2x reward</span>
            </div>
            <p>
              Keep all social apps locked until 18:00 and complete one 45 minute protected session.
            </p>
            <div className="challenge-meter">
              <span style={{ width: `${Math.min(100, (state.focusTodayMinutes / 120) * 100)}%` }} />
            </div>
            <div className="challenge-stats">
              <span>{state.focusTodayMinutes}m focused</span>
              <span>{recoveredMinutes}m recovered</span>
            </div>
          </section>
        </div>

        <div className="split-grid">
          <ScreenTimeChart />
          <AppUsageList apps={state.blockedApps} onToggleApp={actions.onToggleApp} />
        </div>

        <RewardPanel coins={state.coins} rewards={state.rewards} onClaimReward={actions.onClaimReward} />
      </div>
      <ScheduleRail sessions={state.sessions} />
    </div>
  );
}

export function FocusView({ state, activeBlockedApps, actions }: ViewProps) {
  return (
    <div className="feature-grid">
      <FocusTimer
        selectedDuration={state.selectedDuration}
        remainingSeconds={state.remainingSeconds}
        status={state.timerStatus}
        activeMode={state.activeMode}
        activeBlockedCount={activeBlockedApps.length}
        onSelectDuration={actions.onSelectDuration}
        onSelectMode={actions.onSelectMode}
        onStart={actions.onStart}
        onPause={actions.onPause}
        onReset={actions.onReset}
      />
      <section className="panel">
        <div className="panel-header">
          <div>
            <span className="eyebrow">Session shield</span>
            <h2>What gets blocked</h2>
          </div>
          <LockKeyhole size={18} aria-hidden="true" />
        </div>
        <div className="shield-list">
          {activeBlockedApps.map((app) => (
            <span key={app.id}>{app.name}</span>
          ))}
        </div>
        <p className="support-copy">
          Strict mode prevents emergency unlocks during active focus. Browser deployment can model this flow;
          native enforcement requires a companion extension or device agent.
        </p>
      </section>
      <section className="panel wide-panel">
        <div className="panel-header">
          <div>
            <span className="eyebrow">Focus rules</span>
            <h2>Session checklist</h2>
          </div>
        </div>
        <div className="checklist-grid">
          <span>Phone outside reach</span>
          <span>Notifications muted</span>
          <span>One task selected</span>
          <span>Reward available after completion</span>
        </div>
      </section>
    </div>
  );
}

export function BlocklistView({ state, activeBlockedApps, actions }: ViewProps) {
  return (
    <div className="feature-grid">
      <BlocklistPanel
        apps={state.blockedApps}
        onToggleApp={actions.onToggleApp}
        onAddApp={actions.onAddApp}
      />
      <section className="panel">
        <div className="panel-header">
          <div>
            <span className="eyebrow">Protection</span>
            <h2>Active lock summary</h2>
          </div>
          <span className="coin-balance">{activeBlockedApps.length} apps</span>
        </div>
        <div className="summary-stack">
          <p>{estimateRecoveredMinutes(state.blockedApps)} minutes are currently over limit and protected.</p>
          <p>{state.settings.emergencyUnlocks} emergency unlocks remain this week.</p>
          <p>{state.settings.strictMode ? "Strict mode is enabled." : "Strict mode is off."}</p>
        </div>
      </section>
      <section className="panel wide-panel">
        <div className="panel-header">
          <div>
            <span className="eyebrow">Schedules</span>
            <h2>Suggested block windows</h2>
          </div>
        </div>
        <div className="window-grid">
          <span>Morning build: 09:30-11:00</span>
          <span>Afternoon study: 14:00-15:30</span>
          <span>Wind-down: 20:30-22:00</span>
        </div>
      </section>
    </div>
  );
}

export function RewardsView({ state, activeBlockedApps, actions }: ViewProps) {
  return (
    <div className="feature-grid">
      <RewardPanel coins={state.coins} rewards={state.rewards} onClaimReward={actions.onClaimReward} />
      <section className="panel">
        <div className="panel-header">
          <div>
            <span className="eyebrow">Earning rate</span>
            <h2>How coins work</h2>
          </div>
          <Target size={18} aria-hidden="true" />
        </div>
        <div className="summary-stack">
          <p>Base coins scale with session duration.</p>
          <p>Strict mode adds a completion bonus.</p>
          <p>Each active blocklist item increases reward value up to a cap.</p>
          <p>Current protected apps: {activeBlockedApps.length}</p>
        </div>
      </section>
    </div>
  );
}

export function InsightsView({ state }: ViewProps) {
  const bestDay = weeklyFocus.reduce((best, day) =>
    day.focusMinutes > best.focusMinutes ? day : best
  );

  return (
    <div className="feature-grid">
      <ScreenTimeChart />
      <section className="panel">
        <div className="panel-header">
          <div>
            <span className="eyebrow">Patterns</span>
            <h2>What changed</h2>
          </div>
          <SlidersHorizontal size={18} aria-hidden="true" />
        </div>
        <div className="summary-stack">
          <p>Best focus day: {bestDay.day} with {bestDay.focusMinutes} minutes.</p>
          <p>Current streak: {state.streak} days.</p>
          <p>Completed sessions in this browser: {state.sessions.length}.</p>
        </div>
      </section>
      <section className="panel wide-panel">
        <div className="panel-header">
          <div>
            <span className="eyebrow">Recommendations</span>
            <h2>Next behavior nudges</h2>
          </div>
        </div>
        <div className="insight-list">
          {insightNotes.map((note) => (
            <article key={note}>{note}</article>
          ))}
        </div>
      </section>
      <section className="panel wide-panel">
        <div className="panel-header">
          <div>
            <span className="eyebrow">Usage mix</span>
            <h2>Today by category</h2>
          </div>
        </div>
        <div className="usage-summary">
          {appUsageSummary.map((item) => (
            <div key={item.label}>
              <span>{item.label}</span>
              <strong>{item.minutes}m</strong>
              <i style={{ background: item.color, width: `${Math.min(100, item.minutes / 3)}%` }} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function SettingsView({ state, actions }: ViewProps) {
  return (
    <div className="feature-grid">
      <section className="panel settings-panel">
        <div className="panel-header">
          <div>
            <span className="eyebrow">Preferences</span>
            <h2>Focus settings</h2>
          </div>
        </div>
        <label className="setting-row">
          <span>
            <strong>Daily focus goal</strong>
            <small>{state.settings.dailyGoalMinutes} minutes</small>
          </span>
          <input
            type="range"
            min="30"
            max="240"
            step="15"
            value={state.settings.dailyGoalMinutes}
            onChange={(event) => actions.onUpdateSettings({ dailyGoalMinutes: Number(event.target.value) })}
          />
        </label>
        <label className="switch-row">
          <span>
            <strong>Strict mode</strong>
            <small>Prevent unlocks during active sessions</small>
          </span>
          <input
            type="checkbox"
            checked={state.settings.strictMode}
            onChange={(event) => actions.onUpdateSettings({ strictMode: event.target.checked })}
          />
        </label>
        <label className="switch-row">
          <span>
            <strong>Notifications</strong>
            <small>Remind me before scheduled blocks</small>
          </span>
          <input
            type="checkbox"
            checked={state.settings.notifications}
            onChange={(event) => actions.onUpdateSettings({ notifications: event.target.checked })}
          />
        </label>
      </section>
      <section className="panel">
        <div className="panel-header">
          <div>
            <span className="eyebrow">System</span>
            <h2>Demo controls</h2>
          </div>
          <Bell size={18} aria-hidden="true" />
        </div>
        <p className="support-copy">
          Reset the local demo data if you want to replay the challenge flow from its seeded state.
        </p>
        <button className="ghost-action" type="button" onClick={actions.onResetDemo}>
          <RotateCcw size={17} aria-hidden="true" />
          Reset demo data
        </button>
      </section>
    </div>
  );
}
