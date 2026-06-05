import type { BlockedApp } from "../types";

interface AppUsageListProps {
  apps: BlockedApp[];
  onToggleApp: (id: string) => void;
}

export function AppUsageList({ apps, onToggleApp }: AppUsageListProps) {
  const maxMinutes = Math.max(...apps.map((app) => app.todayMinutes), 1);

  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <span className="eyebrow">App usage</span>
          <h2>Distraction pressure</h2>
        </div>
        <span className="muted-label">{apps.filter((app) => app.blocked).length} active blocks</span>
      </div>
      <div className="usage-list">
        {apps.map((app) => {
          const overLimit = app.todayMinutes > app.limitMinutes;

          return (
            <button
              className={`usage-row ${app.blocked ? "blocked" : ""}`}
              key={app.id}
              type="button"
              onClick={() => onToggleApp(app.id)}
            >
              <span className="usage-dot" style={{ background: app.color }} />
              <span className="usage-main">
                <strong>{app.name}</strong>
                <small>{app.category}</small>
              </span>
              <span className="usage-meter" aria-hidden="true">
                <span style={{ width: `${Math.min(100, (app.todayMinutes / maxMinutes) * 100)}%` }} />
              </span>
              <span className={overLimit ? "risk-text" : ""}>{app.todayMinutes}m</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
