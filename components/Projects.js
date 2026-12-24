import Image from "next/image";
import { projects } from "../lib/site";

export default function Projects() {
  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <div className="section-heading" data-reveal>
        <p className="eyebrow">Work</p>
        <h2 id="projects-title">Live products.</h2>
        <p className="section-lead">
          Two products in production: a full-stack ordering platform and a no-code SaaS builder.
        </p>
      </div>
      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.id} data-reveal>
            <a
              className="project-media"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${project.title}`}
            >
              <Image
                src={project.image}
                alt={project.imageAlt}
                width={1200}
                height={750}
                unoptimized
              />
            </a>
            <div className="project-body">
              <div className="project-copy">
                <p className="project-kicker">{project.role}</p>
                <p className="project-url">{project.urlLabel}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-actions">
                  <a className="button button-primary" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    Visit site
                  </a>
                  <a
                    className="button button-ghost"
                    href={project.codeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open GitHub for ${project.title}`}
                  >
                    GitHub
                  </a>
                </div>
              </div>
              <div className="project-side">
                <ul className="project-highlights">
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <ul className="tag-list" aria-label={`Technologies used in ${project.title}`}>
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
