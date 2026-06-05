import { Play, ShieldCheck } from "lucide-react";

interface TopBarProps {
  streak: number;
  coins: number;
  onQuickStart: () => void;
}

export function TopBar({ streak, coins, onQuickStart }: TopBarProps) {
  return (
    <header className="topbar">
      <div>
        <span className="eyebrow">Today</span>
        <h1>Protect your next focus block</h1>
      </div>
      <div className="topbar-actions">
        <div className="status-pill">
          <ShieldCheck size={17} aria-hidden="true" />
          <span>{streak} day streak</span>
        </div>
        <div className="status-pill amber">
          <span>{coins}</span>
          <span>coins</span>
        </div>
        <button className="primary-action" type="button" onClick={onQuickStart}>
          <Play size={17} aria-hidden="true" />
          Start focus
        </button>
      </div>
    </header>
  );
}
