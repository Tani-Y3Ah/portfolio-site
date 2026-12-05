import { profile } from "@/data/profile";

export function Education() {
  const { certificates } = profile;

  return (
    <section className="section" id="education">
      <div className="container">
        <span className="eyebrow">Education & Certificates</span>
        <h2>Where I learned.</h2>
        <div className="education-grid">
          <ul className="education-list">
            {profile.education.map((item) => (
              <li key={`${item.school}-${item.detail}`}>
                <h3>{item.school}</h3>
                <p className="muted">
                  {item.detail} · {item.years}
                </p>
              </li>
            ))}
          </ul>

          <div className="certificate-list">
            {certificates.map((certificate) => (
              <article
                className="certificate card"
                key={certificate.image}
              >
                <a href={certificate.image} target="_blank" rel="noreferrer noopener">
                  <img
                    src={certificate.image}
                    alt={`${certificate.name}: ${certificate.title}`}
                    loading="lazy"
                  />
                </a>
                <h3>{certificate.title}</h3>
                <p className="certificate-title">{certificate.name}</p>
                <p className="muted certificate-meta">
                  {[certificate.issuer, certificate.date]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
