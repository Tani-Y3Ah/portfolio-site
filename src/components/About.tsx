import { profile } from "@/data/profile";

export function About() {
  return (
    <section className="panel" id="about">
      <div className="panel-head">
        <span className="panel-label">About me</span>
      </div>
      <div className="about-copy">
        {profile.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}
