"use client";

import { projects } from "../lib/site";

function onMove(event) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  card.style.setProperty("--tilt-x", `${(-y * 4).toFixed(2)}deg`);
  card.style.setProperty("--tilt-y", `${(x * 5).toFixed(2)}deg`);
}

function onLeave(event) {
  event.currentTarget.style.setProperty("--tilt-x", "0deg");
  event.currentTarget.style.setProperty("--tilt-y", "0deg");
}

export default function Projects() {
  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <div className="section-heading" data-reveal>
        <p className="eyebrow">03 — Projects</p>
        <h2 id="projects-title">Selected work.</h2>
        <p className="section-lead">Three projects, with previews, technologies, and direct links.</p>
      </div>
      <div className="projects-grid">
        {projects.map((project) => (
          <article
            className="project-card"
            key={project.id}
            data-reveal
            onPointerMove={onMove}
            onPointerLeave={onLeave}
          >
            <a
              className="project-media"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${project.title}`}
            >
              <img
                src={project.image}
                alt={project.imageAlt}
                width="1200"
                height="750"
                loading="lazy"
                decoding="async"
              />
            </a>
            <div className="project-body">
              <p className="project-index">{project.index}</p>
              <p className="project-url">{project.urlLabel}</p>
              <h3>{project.title}</h3>
              {project.id === "shija" ? (
                <>
                  {/* TODO: confirm the description */}
                  <p>{project.description}</p>
                </>
              ) : (
                <p>{project.description}</p>
              )}
              <ul className="tag-list" aria-label={`Technologies used in ${project.title}`}>
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <div className="project-actions">
                <a className="button button-primary" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  Visit site
                </a>
                <a
                  className="button button-ghost"
                  href={project.codeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View code for ${project.title}: ${project.codeNote}`}
                >
                  View code
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
