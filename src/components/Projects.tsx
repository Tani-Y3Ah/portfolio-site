import { projects, type Project } from "@/data/projects";

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="project-links">
      {project.liveUrl && (
        <a href={project.liveUrl} target="_blank" rel="noreferrer noopener">
          Live site →
        </a>
      )}
      {project.repoUrl && (
        <a href={project.repoUrl} target="_blank" rel="noreferrer noopener">
          View code →
        </a>
      )}
    </div>
  );
}

export function Projects() {
  return (
    <section className="panel section-gap" id="projects">
      <div className="panel-head">
        <span className="panel-label">Projects</span>
        <span className="panel-link">
          All projects →
        </span>
      </div>
      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project" key={project.slug}>
            <h3>{project.title}</h3>
            {project.team && <span className="badge">Team project</span>}
            <p>{project.summary}</p>
            <div className="project-stack">
              {project.stack.map((item) => (
                <span className="chip" key={item}>
                  {item}
                </span>
              ))}
            </div>
            <ProjectLinks project={project} />
          </article>
        ))}
      </div>
    </section>
  );
}
