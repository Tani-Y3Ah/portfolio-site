import { describe, expect, it } from "vitest";
import { normalizeContributions } from "./contributions";

describe("normalizeContributions", () => {
  it("keeps valid days untouched", () => {
    const days = [
      { date: "2026-01-01", count: 3, level: 2 },
      { date: "2026-01-02", count: 0, level: 0 },
    ];
    expect(normalizeContributions(days)).toEqual(days);
  });

  it("clamps levels into 0–4", () => {
    const days = [
      { date: "a", count: 1, level: 9 },
      { date: "b", count: 1, level: -3 },
    ];
    expect(normalizeContributions(days).map((d) => d.level)).toEqual([4, 0]);
  });

  it("treats missing or negative counts as zero", () => {
    const days = [
      { date: "a", count: -2, level: 0 },
      { date: "b", count: Number.NaN, level: 0 },
    ];
    expect(normalizeContributions(days).map((d) => d.count)).toEqual([0, 0]);
  });

  it("returns an empty array for no days", () => {
    expect(normalizeContributions([])).toEqual([]);
  });
});
