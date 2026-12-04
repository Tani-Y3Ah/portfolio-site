import { profile } from "@/data/profile";

export function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="container contact-inner">
        <span className="eyebrow">Contact</span>
        <h2>Let&apos;s build something.</h2>
        <p className="lede">
          Have an idea, a problem, or a role in mind? Send me a message — I
          would love to hear about it.
        </p>
        <a className="btn btn-primary" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <ul className="contact-links">
          <li>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer noopener"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a href={profile.github} target="_blank" rel="noreferrer noopener">
              GitHub
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
