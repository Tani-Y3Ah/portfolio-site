import { profile } from "@/data/profile";

export function Education() {
  return (
    <section className="panel" id="education">
      <div className="panel-head">
        <span className="panel-label">Educational Background</span>
      </div>
      <ul className="edu-timeline">
        {profile.education.map((item) => (
          <li className="edu-item" key={`${item.school}-${item.detail}`}>
            <p className="edu-school">{item.school}</p>
            <p className="edu-detail">
              {item.detail} · {item.years}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
