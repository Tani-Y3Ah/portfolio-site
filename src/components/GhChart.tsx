"use client";

export function GhChart({ user }: { user: string }) {
  return (
    <img
      src={`https://ghchart.rshah.org/${user}`}
      alt={`GitHub contribution graph for ${user}`}
      onError={(event) => {
        event.currentTarget.style.display = "none";
      }}
    />
  );
}
