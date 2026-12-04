import { profile } from "@/data/profile";

export function About() {
  return (
    <section className="section" id="about">
      <div className="container about-grid">
        <div>
          <span className="eyebrow">About</span>
          <h2>I build for the problem in front of me.</h2>
        </div>
        <div className="about-copy">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
