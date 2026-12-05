import { profile } from "@/data/profile";

export function Certificates() {
  return (
    <section className="panel" id="certificates">
      <div className="panel-head">
        <span className="panel-label">Certificates</span>
        <span className="panel-link">
          All Certificates →
        </span>
      </div>
      <div className="cert-grid">
        {profile.certificates.map((certificate) => (
          <a
            className="cert"
            key={certificate.image}
            href={certificate.image}
            target="_blank"
            rel="noreferrer noopener"
            title={`${certificate.title} — ${certificate.issuer}`}
          >
            <img
              src={certificate.image}
              alt={`${certificate.name}: ${certificate.title}, ${certificate.issuer}`}
              loading="lazy"
            />
          </a>
        ))}
      </div>
    </section>
  );
}
