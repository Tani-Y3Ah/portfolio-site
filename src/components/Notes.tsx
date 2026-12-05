import { profile } from "@/data/profile";

export function Notes() {
  return (
    <section className="panel" id="notes">
      <div className="panel-head">
        <span className="panel-label">Notes &amp; Learnings</span>
        <span className="panel-link">
          All Notes &amp; Learnings →
        </span>
      </div>
      <ul className="notes-list">
        {profile.journey.map((item, index) => (
          <li className="notes-item" key={`${item.year}-${index}`}>
            <span className="notes-year">{item.year}</span>
            <p className="notes-text">{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
