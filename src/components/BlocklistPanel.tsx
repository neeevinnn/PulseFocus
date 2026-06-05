import { Plus, Shield, ShieldOff } from "lucide-react";
import { FormEvent, useState } from "react";
import type { BlockedApp } from "../types";

interface BlocklistPanelProps {
  apps: BlockedApp[];
  onToggleApp: (id: string) => void;
  onAddApp: (name: string) => void;
}

export function BlocklistPanel({ apps, onToggleApp, onAddApp }: BlocklistPanelProps) {
  const [customApp, setCustomApp] = useState("");

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmedName = customApp.trim();
    if (!trimmedName) {
      return;
    }
    onAddApp(trimmedName);
    setCustomApp("");
  }

  return (
    <section className="panel blocklist-panel">
      <div className="panel-header">
        <div>
          <span className="eyebrow">Blocklist</span>
          <h2>Protected apps</h2>
        </div>
        <span className="muted-label">{apps.filter((app) => app.blocked).length} locked now</span>
      </div>
      <div className="block-grid">
        {apps.map((app) => (
          <button
            className={`block-card ${app.blocked ? "locked" : ""}`}
            key={app.id}
            type="button"
            onClick={() => onToggleApp(app.id)}
          >
            <span className="block-icon">{app.blocked ? <Shield size={18} /> : <ShieldOff size={18} />}</span>
            <strong>{app.name}</strong>
            <span>
              {app.todayMinutes}m used / {app.limitMinutes}m limit
            </span>
          </button>
        ))}
      </div>
      <form className="inline-form" onSubmit={handleSubmit}>
        <label htmlFor="custom-app">Add app or domain</label>
        <div>
          <input
            id="custom-app"
            value={customApp}
            onChange={(event) => setCustomApp(event.target.value)}
            placeholder="Example: TikTok"
          />
          <button className="secondary-action" type="submit">
            <Plus size={16} aria-hidden="true" />
            Add
          </button>
        </div>
      </form>
    </section>
  );
}
