import { profile } from "@/data/profile";

const groups = [
  ["Frontend", profile.skills.frontend],
  ["Backend & Data", profile.skills.backend],
  ["Tools & DevOps", profile.skills.tools],
  ["Learning", profile.skills.learning],
] as const;

export function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <span className="eyebrow">Skills</span>
        <h2>What I work with.</h2>
        <div className="skills-grid">
          {groups.map(([label, items]) => (
            <div className="skill-group" key={label}>
              <h3>{label}</h3>
              <ul className="chip-list">
                {items.map((item) => (
                  <li className="chip" key={item}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
