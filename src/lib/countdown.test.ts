import { describe, expect, it } from "vitest";
import { daysUntil, formatLongDate } from "./countdown";

describe("daysUntil", () => {
  it("counts whole days to the flagship sailing date", () => {
    const now = new Date("2026-12-16T21:00:00Z");
    expect(daysUntil("2027-09-16", now)).toBe(274);
  });

  it("is zero on the day itself and negative after", () => {
    expect(daysUntil("2027-09-16", new Date("2027-09-16T08:00:00Z"))).toBe(0);
    expect(daysUntil("2027-09-16", new Date("2027-09-17T08:00:00Z"))).toBe(-1);
  });

  it("rejects invalid dates", () => {
    expect(() => daysUntil("not-a-date")).toThrow();
  });
});

describe("formatLongDate", () => {
  it("renders a full human date", () => {
    expect(formatLongDate("2027-09-16")).toContain("September 16, 2027");
    expect(formatLongDate("2027-05-22")).toContain("May 22, 2027");
  });
});
