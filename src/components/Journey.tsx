import { profile } from "@/data/profile";

export function Journey() {
  return (
    <section className="section" id="journey">
      <div className="container journey-grid">
        <div>
          <span className="eyebrow">Journey</span>
          <h2>How I got here.</h2>
        </div>
        <ol className="timeline">
          {profile.journey.map((item, index) => (
            <li className="timeline-item" key={`${item.year}-${index}`}>
              <span className="timeline-year">{item.year}</span>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
