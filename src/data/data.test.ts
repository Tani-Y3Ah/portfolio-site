import { describe, expect, it } from "vitest";
import { profile } from "./profile";
import { projects } from "./projects";

describe("content data", () => {
  it("has valid contact details", () => {
    expect(profile.email).toMatch(/@/);
    expect(profile.github).toContain("github.com/Tani-Y3Ah");
  });

  it("has exactly one featured project", () => {
    expect(projects.filter((p) => p.featured)).toHaveLength(1);
  });

  it("marks team projects as team", () => {
    expect(projects.find((p) => p.slug === "law-firm")?.team).toBe(true);
  });
});
