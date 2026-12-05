export type ContributionDay = {
  date: string;
  count: number;
  level: number;
};

export function normalizeContributions(
  days: ContributionDay[]
): ContributionDay[] {
  return days.map((day) => ({
    date: day.date,
    count: Number.isFinite(day.count) ? Math.max(0, Math.trunc(day.count)) : 0,
    level: Number.isFinite(day.level)
      ? Math.min(4, Math.max(0, Math.round(day.level)))
      : 0,
  }));
}
