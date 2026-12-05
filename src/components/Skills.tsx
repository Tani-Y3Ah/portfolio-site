import { profile } from "@/data/profile";

const groups = [
  ["Frontend", profile.skills.frontend],
  ["Backend & Data", profile.skills.backend],
  ["Tools & DevOps", profile.skills.tools],
  ["Learning", profile.skills.learning],
] as const;

export function Skills() {
  return (
    <section className="panel section-gap" id="skills">
      <div className="panel-head">
        <span className="panel-label">Skills</span>
        <span className="panel-link">
          View all →
        </span>
      </div>
      <div className="skills-groups">
        {groups.map(([label, items]) => (
          <div className="skill-group" key={label}>
            <h3>{label}</h3>
            <div className="skill-items">
              {items.map((item) => (
                <span className="chip" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
