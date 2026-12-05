"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import {
  normalizeContributions,
  type ContributionDay,
} from "@/lib/contributions";

type Status = "loading" | "ready" | "error";

const ENDPOINT = `https://github-contributions-api.jogruber.de/v4/${profile.githubUsername}?y=last`;

type Payload = {
  total?: { lastYear?: number };
  contributions?: ContributionDay[];
};

export function GitHubActivity() {
  const [status, setStatus] = useState<Status>("loading");
  const [days, setDays] = useState<ContributionDay[]>([]);
  const [total, setTotal] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;

    fetch(ENDPOINT)
      .then((response) => {
        if (!response.ok) throw new Error("Contribution request failed");
        return response.json() as Promise<Payload>;
      })
      .then((data) => {
        if (cancelled) return;
        setDays(normalizeContributions(data.contributions ?? []));
        setTotal(
          typeof data.total?.lastYear === "number" ? data.total.lastYear : null
        );
        setStatus("ready");
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section
      className="panel section-gap"
      id="github"
      aria-label="GitHub activity"
    >
      <div className="gh-head">
        <span className="gh-label">07 — github</span>
        <a
          className="gh-handle"
          href={profile.github}
          target="_blank"
          rel="noreferrer noopener"
        >
          @{profile.githubUsername} ↗
        </a>
      </div>

      {status === "loading" && <p className="gh-summary">Loading contributions…</p>}

      {status === "error" && (
        <p className="gh-summary">
          Live contributions are unavailable right now —{" "}
          <a href={profile.github}>view my GitHub profile</a>.
        </p>
      )}

      {status === "ready" && (
        <>
          <p className="gh-summary">
            {total !== null
              ? `${total} contributions in the last year`
              : "Contributions in the last year"}
          </p>
          <div className="gh-dots" aria-hidden="true">
            {days.map((day) => (
              <span
                key={day.date}
                className={`gh-dot gh-dot-${day.level}`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
