"use client";

import { experience, marqueeItems, person } from "../lib/site";
import { IconArrow } from "./Icons";

export default function Hero() {
  const loop = [...marqueeItems, ...marqueeItems];

  return (
    <>
      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-copy" data-reveal>
          <p className="eyebrow">
            <span className="status-dot" aria-hidden="true" />
            {person.location}
          </p>
          <h1 id="hero-title">
            Kaltrim
            <span>Kodraliu</span>
          </h1>
          <p className="hero-role">{person.role}</p>
          <p className="hero-lead">
            I build complete web products, from the interface and application state to APIs, data, and deployment.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              View work
              <IconArrow />
            </a>
            <a className="button button-ghost" href="#contact">
              Contact me
            </a>
          </div>
          <dl className="hero-stats">
            <div>
              <dt>Experience</dt>
              <dd>3+ years</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>End-to-end products</dd>
            </div>
            <div>
              <dt>Contact</dt>
              <dd>
                <a href={person.phoneHref}>{person.phoneDisplay}</a>
              </dd>
            </div>
          </dl>
        </div>

        <aside className="hero-stage" data-reveal aria-label="Professional summary">
          <div className="stage-card">
            <p className="panel-label">Currently</p>
            <p className="panel-title">{experience[0].title}</p>
            <p className="panel-text">{experience[0].place}</p>
            <p className="panel-period">{experience[0].period}</p>
            <div className="stage-orbit" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <ul className="stage-list">
              <li>Interfaces</li>
              <li>APIs and data</li>
              <li>Full-stack delivery</li>
            </ul>
          </div>
        </aside>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {loop.map((item, index) => (
            <span key={`${item}-${index}`}>{item}</span>
          ))}
        </div>
      </div>
    </>
  );
}
