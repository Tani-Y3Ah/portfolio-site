import { profile } from "@/data/profile";

export function Contact() {
  return (
    <section className="panel section-gap" id="contact">
      <div className="panel-head">
        <span className="panel-label">Let&apos;s Get In Touch</span>
      </div>
      <div className="contact-rows">
        <a className="contact-row" href={`mailto:${profile.email}`}>
          <strong>Email</strong>
          <span>{profile.email}</span>
        </a>
        <a
          className="contact-row"
          href={profile.github}
          target="_blank"
          rel="noreferrer noopener"
        >
          <strong>GitHub</strong>
          <span>@{profile.githubUsername}</span>
        </a>
        <a
          className="contact-row"
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer noopener"
        >
          <strong>LinkedIn</strong>
          <span>Tanya Mae Fontanilla</span>
        </a>
      </div>
    </section>
  );
}
