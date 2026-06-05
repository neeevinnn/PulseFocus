import { weeklyFocus } from "../data/seed";

export function ScreenTimeChart() {
  const maxMinutes = Math.max(...weeklyFocus.map((day) => day.screenMinutes));

  return (
    <section className="panel chart-panel">
      <div className="panel-header">
        <div>
          <span className="eyebrow">Insights</span>
          <h2>Weekly balance</h2>
        </div>
        <span className="muted-label">Focus vs screen time</span>
      </div>
      <div className="bar-chart" aria-label="Weekly focus and screen time chart">
        {weeklyFocus.map((day) => {
          const screenHeight = (day.screenMinutes / maxMinutes) * 100;
          const focusHeight = (day.focusMinutes / maxMinutes) * 100;

          return (
            <div className="bar-group" key={day.day}>
              <div className="bar-stack">
                <span
                  className="bar screen"
                  style={{ height: `${screenHeight}%` }}
                  title={`${day.screenMinutes} screen minutes`}
                />
                <span
                  className="bar focus"
                  style={{ height: `${focusHeight}%` }}
                  title={`${day.focusMinutes} focus minutes`}
                />
              </div>
              <span>{day.day}</span>
            </div>
          );
        })}
      </div>
      <div className="legend">
        <span>
          <i className="legend-dot focus-dot" />
          Focus
        </span>
        <span>
          <i className="legend-dot screen-dot" />
          Screen time
        </span>
      </div>
    </section>
  );
}
