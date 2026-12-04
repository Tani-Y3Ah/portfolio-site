import { projects, type Project } from "@/data/projects";

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="project-links">
      {project.liveUrl && (
        <a
          className="btn btn-primary"
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer noopener"
        >
          View live site
        </a>
      )}
      {project.repoUrl && (
        <a
          className="btn btn-ghost"
          href={project.repoUrl}
          target="_blank"
          rel="noreferrer noopener"
        >
          View code
        </a>
      )}
    </div>
  );
}

function Stack({ items }: { items: string[] }) {
  return (
    <ul className="chip-list">
      {items.map((item) => (
        <li className="chip" key={item}>
          {item}
        </li>
      ))}
    </ul>
  );
}

export function Projects() {
  const featured = projects.find((project) => project.featured);
  const rest = projects.filter((project) => !project.featured);

  return (
    <section className="section" id="projects">
      <div className="container">
        <span className="eyebrow">Projects</span>
        <h2>Things I have built.</h2>

        {featured && (
          <article className="project-featured card">
            <div className="project-heading">
              <h3>{featured.title}</h3>
              {featured.team && <span className="badge">Team project</span>}
            </div>
            <p className="project-summary">{featured.summary}</p>
            <p className="muted">{featured.description}</p>
            <Stack items={featured.stack} />
            <ProjectLinks project={featured} />
          </article>
        )}

        <div className="project-grid">
          {rest.map((project) => (
            <article className="project-card card" key={project.slug}>
              <div className="project-heading">
                <h3>{project.title}</h3>
                {project.team && <span className="badge">Team project</span>}
              </div>
              <p className="project-summary">{project.summary}</p>
              <p className="muted">{project.description}</p>
              <Stack items={project.stack} />
              <ProjectLinks project={project} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
