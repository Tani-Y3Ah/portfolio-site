import { profile } from "@/data/profile";

export const metadata = {
  title: `Certificates — ${profile.name}`,
  description: `All certificates for ${profile.name}.`,
};

export default function Certifications() {
  return (
    <main className="cert-page">
      <div className="head">
        <h1>All Certifications</h1>
        <a href="/">Back to home &lsaquo;</a>
      </div>

      <p className="cert-page-count">
        {profile.certificates.length} certificates
      </p>

      <div className="certs">
        {profile.certificates.map((certificate) => (
          <a
            className="slot"
            key={certificate.image}
            href={certificate.image}
            target="_blank"
            rel="noreferrer noopener"
            title={`${certificate.title} — ${certificate.issuer}`}
          >
            <img src={certificate.image} alt={certificate.title} />
            <span className="sr-only">{certificate.title}</span>
          </a>
        ))}
      </div>
    </main>
  );
}
