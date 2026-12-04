import { describe, expect, it } from "vitest";
import { filterActivity } from "./github";

const events = [
  {
    id: "1",
    type: "PushEvent",
    repo: { name: "Tani-Y3Ah/SAMAALON" },
    created_at: "2026-12-01T00:00:00Z",
  },
  {
    id: "2",
    type: "DeleteEvent",
    repo: { name: "Tani-Y3Ah/old" },
    created_at: "2026-12-01T00:00:00Z",
  },
  {
    id: "3",
    type: "PullRequestEvent",
    repo: { name: "Tani-Y3Ah/portfolio-site" },
    created_at: "2026-12-02T00:00:00Z",
  },
];

describe("filterActivity", () => {
  it("keeps human-meaningful events and drops deletes", () => {
    const result = filterActivity(events);
    expect(result.map((a) => a.id)).toEqual(["1", "3"]);
  });

  it("labels a push with the repo name", () => {
    expect(filterActivity(events)[0].label).toContain("SAMAALON");
  });

  it("returns an empty array for no events", () => {
    expect(filterActivity([])).toEqual([]);
  });
});
