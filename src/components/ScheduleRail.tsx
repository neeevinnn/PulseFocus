import { CalendarClock, Trophy } from "lucide-react";
import { scheduleItems } from "../data/seed";
import type { FocusSession } from "../types";

interface ScheduleRailProps {
  sessions: FocusSession[];
}

export function ScheduleRail({ sessions }: ScheduleRailProps) {
  return (
    <aside className="right-rail">
      <section className="panel">
        <div className="panel-header">
          <div>
            <span className="eyebrow">Schedule</span>
            <h2>Upcoming locks</h2>
          </div>
          <CalendarClock size={18} aria-hidden="true" />
        </div>
        <div className="schedule-list">
          {scheduleItems.map((item) => (
            <article className="schedule-item" key={item.id}>
              <time>{item.time}</time>
              <div>
                <strong>{item.title}</strong>
                <span>
                  {item.durationMinutes}m / {item.protectedApps} apps
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="panel">
        <div className="panel-header">
          <div>
            <span className="eyebrow">Recent wins</span>
            <h2>Session log</h2>
          </div>
          <Trophy size={18} aria-hidden="true" />
        </div>
        <div className="session-log">
          {sessions.length === 0 ? (
            <p className="empty-copy">Complete a focus session to build your proof trail.</p>
          ) : (
            sessions.slice(0, 4).map((session) => (
              <article className="session-row" key={session.id}>
                <strong>{session.durationMinutes}m {session.mode}</strong>
                <span>+{session.coinsEarned} coins</span>
              </article>
            ))
          )}
        </div>
      </section>
    </aside>
  );
}
