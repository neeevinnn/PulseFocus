import { Pause, Play, RotateCcw, Square } from "lucide-react";
import { focusDurations, focusModes } from "../data/seed";
import { formatSeconds, getTimerProgress, getTimerStatusLabel } from "../lib/focus";
import type { TimerStatus } from "../types";

interface FocusTimerProps {
  selectedDuration: number;
  remainingSeconds: number;
  status: TimerStatus;
  activeMode: string;
  activeBlockedCount: number;
  onSelectDuration: (duration: number) => void;
  onSelectMode: (mode: string) => void;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
}

export function FocusTimer({
  selectedDuration,
  remainingSeconds,
  status,
  activeMode,
  activeBlockedCount,
  onSelectDuration,
  onSelectMode,
  onStart,
  onPause,
  onReset
}: FocusTimerProps) {
  const progress = getTimerProgress(remainingSeconds, selectedDuration);
  const statusLabel = getTimerStatusLabel(status);
  const circumference = 2 * Math.PI * 88;
  const dashOffset = circumference - (progress / 100) * circumference;
  const isRunning = status === "running";

  return (
    <section className="focus-panel panel">
      <div className="panel-header">
        <div>
          <span className="eyebrow">Focus session</span>
          <h2>{activeMode}</h2>
        </div>
        <span className={`timer-status ${status}`}>{statusLabel}</span>
      </div>

      <div className="timer-layout">
        <div className="timer-ring" aria-label={`${Math.round(progress)} percent complete`}>
          <svg viewBox="0 0 220 220" role="img" aria-hidden="true">
            <circle className="timer-track" cx="110" cy="110" r="88" />
            <circle
              className="timer-progress"
              cx="110"
              cy="110"
              r="88"
              style={{
                strokeDasharray: circumference,
                strokeDashoffset: dashOffset
              }}
            />
          </svg>
          <div className="timer-center">
            <strong>{formatSeconds(remainingSeconds)}</strong>
            <span>{activeBlockedCount} apps blocked</span>
          </div>
        </div>

        <div className="timer-controls">
          <div className="segmented" aria-label="Focus duration">
            {focusDurations.map((duration) => (
              <button
                className={duration === selectedDuration ? "selected" : ""}
                key={duration}
                type="button"
                onClick={() => onSelectDuration(duration)}
                disabled={isRunning}
              >
                {duration}m
              </button>
            ))}
          </div>
          <div className="mode-grid" aria-label="Focus mode">
            {focusModes.map((mode) => (
              <button
                className={mode === activeMode ? "selected" : ""}
                key={mode}
                type="button"
                onClick={() => onSelectMode(mode)}
              >
                {mode}
              </button>
            ))}
          </div>
          <div className="button-row">
            <button className="primary-action" type="button" onClick={isRunning ? onPause : onStart}>
              {isRunning ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
              {isRunning ? "Pause" : "Start"}
            </button>
            <button className="ghost-action" type="button" onClick={onReset}>
              {status === "complete" ? (
                <RotateCcw size={17} aria-hidden="true" />
              ) : (
                <Square size={17} aria-hidden="true" />
              )}
              Reset
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
