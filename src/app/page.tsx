import { GhChart } from "@/components/GhChart";
import { ThemeToggle } from "@/components/ThemeToggle";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

const GITHUB_USER = profile.githubUsername;
const EMAIL = profile.email;

const SKILLS = [
  ...profile.skills.frontend,
  ...profile.skills.backend,
  ...profile.skills.tools,
  ...profile.skills.learning,
];

const INFO_ICON = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M12 11v6M12 7v.5" />
  </svg>
);

const CAP_ICON = (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    style={{ width: 18, height: 18 }}
    aria-hidden="true"
  >
    <path d="M12 3L1 9l11 6 9-4.9V17h2V9L12 3zM5 13.2v4L12 21l7-3.8v-4L12 17l-7-3.8z" />
  </svg>
);

export default function Home() {
  return (
    <>
      <header className="nav">
        <a className="logo" href="#top">
          TanYabani.
        </a>
        <nav>
          <ul>
            <li>
              <a href="#projects">PROJECTS</a>
            </li>
            <li>
              <a href="#skills">SKILLS</a>
            </li>
            <li>
              <a href="#contact">CONTACT</a>
            </li>
            <li>
              <ThemeToggle />
            </li>
          </ul>
        </nav>
      </header>

      <section className="profile" id="top">
        <div className="avatar">
          {profile.photo && <img src={profile.photo} alt={profile.name} />}
        </div>
        <div>
          <h1 className="name">
            Tanya Fontanilla
            <svg viewBox="0 0 24 24" aria-label="Verified" aria-hidden="false">
              <circle cx="12" cy="12" r="11" fill="#1d9bf0" />
              <path
                d="M7 12.5l3.2 3.2L17 9"
                stroke="#fff"
                strokeWidth="2.4"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </h1>
          <p className="loc">{profile.location}</p>
          <span className="cv is-placeholder" title="Add your CV file first">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M12 4v11m0 0l-4-4m4 4l4-4M5 20h14" />
            </svg>
            Download CV
          </span>
        </div>
      </section>

      <div className="marquee" aria-label="Roles">
        <div className="track">
          <MarqueeRow />
          <MarqueeRow />
        </div>
      </div>

      <main>
        <div className="cols">
          <div className="stack">
            <section className="card about">
              <div className="head">
                <h2>
                  {INFO_ICON}
                  About me
                </h2>
              </div>
              <div className="slot">
                <p>{profile.about[0]}</p>
                <p>{profile.about[1]}</p>
              </div>
            </section>

            <section className="card edu">
              <div className="head">
                <h2>
                  {CAP_ICON}
                  Educational Background
                </h2>
              </div>
              <ol>
                {profile.education.map((item) => (
                  <li key={`${item.school}-${item.detail}`}>
                    <b>{item.detail}</b>
                    <span>{item.school}</span>
                    <span>{item.years}</span>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          <div className="stack">
            <section className="card">
              <div className="head">
                <h2>
                  {INFO_ICON}
                  Certificates
                </h2>
                <a href="/certifications">All Certifications &rsaquo;</a>
              </div>
              <div className="certs" id="certificates">
                {profile.certificates.slice(0, 6).map((certificate) => (
                  <a
                    className="slot"
                    key={certificate.image}
                    href={certificate.image}
                    target="_blank"
                    rel="noreferrer noopener"
                    title={`${certificate.title} — ${certificate.issuer}`}
                  >
                    <img src={certificate.image} alt={certificate.title} />
                  </a>
                ))}
              </div>
            </section>

            <section className="card">
              <div className="head">
                <h2>
                  {INFO_ICON}
                  Notes &amp; Learnings
                </h2>
                <a href="#notes">All Notes &amp; Learnings &rsaquo;</a>
              </div>
              <div className="notes" id="notes">
                {profile.journey.map((item, index) => (
                  <a
                    className="slot"
                    key={`${item.year}-${index}`}
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    <span>{item.text}</span>
                    <small>{item.year}</small>
                  </a>
                ))}
              </div>
            </section>
          </div>
        </div>

        <section
          className="card"
          id="projects"
          style={{ padding: "26px 30px 30px" }}
        >
          <div className="head">
            <h2>Projects</h2>
            <a href={profile.github}>All projects &rsaquo;</a>
          </div>
          <div className="projects">
            {projects.map((project) => (
              <a
                className="slot"
                key={project.slug}
                href={project.liveUrl ?? project.repoUrl}
                target="_blank"
                rel="noreferrer noopener"
              >
                {project.title}
              </a>
            ))}
          </div>
        </section>

        <section
          className="card"
          id="skills"
          style={{ padding: "22px 30px 14px" }}
        >
          <div className="head">
            <h2>Skills</h2>
            <a href={profile.github}>View All &rsaquo;</a>
          </div>
          <div className="skills">
            {SKILLS.map((skill) => (
              <div className="slot" key={skill}>
                {skill}
              </div>
            ))}
          </div>
        </section>

        <section className="card gh">
          <div className="head">
            <h2>Github Activity</h2>
          </div>
          {/* shared community mirror of the public GitHub contribution graph */}
          <GhChart user={GITHUB_USER} />
        </section>

        <div className="bottom" id="contact">
          <section className="card ide">
            <div className="head">
              <h2>Outside the IDE</h2>
            </div>
            <div className="slot tall" />
            <div className="collage" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
          </section>

          <section className="card contact">
            <div className="head">
              <h2>Let&apos;s Get In Touch</h2>
            </div>
            <a
              className="link"
              href={profile.github}
              target="_blank"
              rel="noreferrer noopener"
            >
              <img alt="" src="https://cdn.jsdelivr.net/npm/simple-icons@11/icons/github.svg" />
              GitHub
            </a>
            <a className="link" href={`mailto:${EMAIL}`}>
              <img alt="" src="https://cdn.jsdelivr.net/npm/simple-icons@11/icons/gmail.svg" />
              Email
            </a>
            <a
              className="link"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer noopener"
            >
              <img alt="" src="https://cdn.jsdelivr.net/npm/simple-icons@11/icons/linkedin.svg" />
              LinkedIn
            </a>
          </section>
        </div>
      </main>
    </>
  );
}

function MarqueeRow() {
  return (
    <>
      <span>Frontend Developer</span>
      <span>Web Designer</span>
      <span>Frontend Developer</span>
      <span>Web Designer</span>
    </>
  );
}
