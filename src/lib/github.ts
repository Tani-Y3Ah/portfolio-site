export type GitHubEvent = {
  id: string;
  type: string;
  repo: { name: string };
  created_at: string;
};

export type ActivityItem = {
  id: string;
  label: string;
  repo: string;
  date: string;
};

const KEEP = new Set([
  "PushEvent",
  "PullRequestEvent",
  "CreateEvent",
  "ReleaseEvent",
  "IssuesEvent",
]);

const VERB: Record<string, string> = {
  PushEvent: "Pushed code to",
  PullRequestEvent: "Opened a pull request in",
  CreateEvent: "Created",
  ReleaseEvent: "Released",
  IssuesEvent: "Worked on an issue in",
};

export function filterActivity(events: GitHubEvent[]): ActivityItem[] {
  return events
    .filter((event) => KEEP.has(event.type))
    .map((event) => ({
      id: event.id,
      label: `${VERB[event.type] ?? "Worked on"} ${
        event.repo.name.split("/")[1]
      }`,
      repo: event.repo.name,
      date: event.created_at,
    }));
}
