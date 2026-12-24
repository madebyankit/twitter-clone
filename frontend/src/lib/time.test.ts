import { formatRelativeTime } from "@/lib/time";

const now = new Date("2026-06-15T12:00:00Z");
const ago = (seconds: number) => new Date(now.getTime() - seconds * 1000).toISOString();

describe("formatRelativeTime", () => {
  it.each([
    [10, "now"],
    [5 * 60, "5m"],
    [3 * 3600, "3h"],
    [4 * 86400, "4d"],
  ])("%i seconds ago is %s", (seconds, expected) => {
    expect(formatRelativeTime(ago(seconds), now)).toBe(expected);
  });

  it("shows a date after a week, with the year only when it differs", () => {
    expect(formatRelativeTime("2026-03-02T12:00:00Z", now)).toMatch(/Mar\s+2$/);
    expect(formatRelativeTime("2024-03-02T12:00:00Z", now)).toMatch(/2024/);
  });

  it("treats a clock-skewed future timestamp as now", () => {
    expect(formatRelativeTime("2026-06-15T12:00:30Z", now)).toBe("now");
  });
});
