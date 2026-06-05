import { describe, expect, it } from "vitest";
import {
  estimateRecoveredMinutes,
  formatSeconds,
  getTimerProgress,
  scoreFocusSession
} from "../lib/focus";
import type { BlockedApp } from "../types";

describe("focus utilities", () => {
  it("formats remaining seconds as mm:ss", () => {
    expect(formatSeconds(1500)).toBe("25:00");
    expect(formatSeconds(9)).toBe("00:09");
    expect(formatSeconds(-10)).toBe("00:00");
  });

  it("calculates bounded timer progress", () => {
    expect(getTimerProgress(1500, 25)).toBe(0);
    expect(getTimerProgress(750, 25)).toBe(50);
    expect(getTimerProgress(-1, 25)).toBe(100);
  });

  it("rewards strict protected sessions with a capped blocklist bonus", () => {
    expect(scoreFocusSession(25, true, 3)).toBe(69);
    expect(scoreFocusSession(25, false, 20)).toBe(69);
  });

  it("estimates recovered minutes only for active blocked apps over limit", () => {
    const apps: BlockedApp[] = [
      {
        id: "one",
        name: "One",
        category: "Social",
        limitMinutes: 10,
        todayMinutes: 30,
        blocked: true,
        color: "#fff"
      },
      {
        id: "two",
        name: "Two",
        category: "Video",
        limitMinutes: 20,
        todayMinutes: 50,
        blocked: false,
        color: "#fff"
      }
    ];

    expect(estimateRecoveredMinutes(apps)).toBe(20);
  });
});
