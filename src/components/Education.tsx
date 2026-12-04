import { profile } from "@/data/profile";

export function Education() {
  const { certificate } = profile;

  return (
    <section className="section" id="education">
      <div className="container">
        <span className="eyebrow">Education & Certificate</span>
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

          <div className="certificate card">
            <h3>{certificate.name}</h3>
            <p className="certificate-title">{certificate.title}</p>
            {certificate.image ? (
              <img
                src={certificate.image}
                alt={`${certificate.name}: ${certificate.title}`}
              />
            ) : (
              <div className="certificate-placeholder">
                <span>Certificate</span>
                <p className="muted">Certificate image coming soon.</p>
              </div>
            )}
            {(certificate.issuer || certificate.date) && (
              <p className="muted certificate-meta">
                {[certificate.issuer, certificate.date]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
