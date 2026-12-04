"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import {
  filterActivity,
  type ActivityItem,
  type GitHubEvent,
} from "@/lib/github";

type Status = "loading" | "ready" | "error";

export function GitHubActivity() {
  const [status, setStatus] = useState<Status>("loading");
  const [repos, setRepos] = useState<number | null>(null);
  const [items, setItems] = useState<ActivityItem[]>([]);

  useEffect(() => {
    let cancelled = false;
    const base = `https://api.github.com/users/${profile.githubUsername}`;

    async function load() {
      try {
        const [userResponse, eventsResponse] = await Promise.all([
          fetch(base),
          fetch(`${base}/events/public?per_page=30`),
        ]);
        if (!userResponse.ok || !eventsResponse.ok) {
          throw new Error("GitHub API request failed");
        }
        const user = (await userResponse.json()) as { public_repos: number };
        const events = (await eventsResponse.json()) as GitHubEvent[];
        if (cancelled) return;
        setRepos(user.public_repos);
        setItems(filterActivity(events).slice(0, 5));
        setStatus("ready");
      } catch {
        if (!cancelled) setStatus("error");
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="section" id="github">
      <div className="container github-grid">
        <div>
          <span className="eyebrow">GitHub</span>
          <h2>Building in public.</h2>
          <p className="lede">
            I use GitHub every day to version, review, and ship my work. Here is
            what I have been doing lately.
          </p>
          <a
            className="btn btn-ghost"
            href={profile.github}
            target="_blank"
            rel="noreferrer noopener"
          >
            View GitHub profile
          </a>
        </div>

        <div className="github-panel card" aria-live="polite">
          {status === "loading" && (
            <p className="muted">Loading recent activity…</p>
          )}

          {status === "error" && (
            <p className="muted">
              Live activity is unavailable right now — visit my GitHub profile
              to see what I am working on.
            </p>
          )}

          {status === "ready" && (
            <>
              {repos !== null && (
                <p className="github-count">{repos} public repositories</p>
              )}
              {items.length > 0 ? (
                <ul className="github-list">
                  {items.map((item) => (
                    <li key={item.id}>
                      <span>{item.label}</span>
                      <time dateTime={item.date}>
                        {new Date(item.date).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </time>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="muted">No recent public activity to show.</p>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
