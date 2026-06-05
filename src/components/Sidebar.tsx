import { navigationItems } from "../data/seed";
import type { ViewId } from "../types";
import { Brand } from "./Brand";

interface SidebarProps {
  activeView: ViewId;
  onChangeView: (view: ViewId) => void;
}

export function Sidebar({ activeView, onChangeView }: SidebarProps) {
  return (
    <aside className="sidebar" aria-label="Primary navigation">
      <Brand />
      <nav className="nav-list">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;

          return (
            <button
              className={`nav-item ${isActive ? "active" : ""}`}
              key={item.id}
              type="button"
              onClick={() => onChangeView(item.id)}
              aria-current={isActive ? "page" : undefined}
            >
              <Icon size={18} aria-hidden="true" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
      <div className="sidebar-callout">
        <span>Challenge</span>
        <strong>No social apps until 18:00</strong>
        <p>Protect 3 more sessions to earn a double reward.</p>
      </div>
    </aside>
  );
}
