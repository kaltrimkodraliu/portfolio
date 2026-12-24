"use client";

import { marqueeItems, person } from "../lib/site";
import { IconArrow } from "./Icons";

export default function Hero() {
  const loop = [...marqueeItems, ...marqueeItems];

  return (
    <>
      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-copy" data-reveal>
          <p className="eyebrow">
            <span className="status-dot" aria-hidden="true" />
            Portfolio · {person.location}
          </p>
          <h1 id="hero-title">
            Kaltrim
            <span>Kodraliu</span>
          </h1>
          <p className="hero-role">{person.role}</p>
          <p className="hero-lead">
            I design and build websites and web products that stay clear, load quickly, and work well on every screen.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              View projects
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
              <dd>React and TypeScript</dd>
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
            <p className="panel-title">Frontend Developer</p>
            <p className="panel-text">Flex Business Solutions</p>
            <div className="stage-orbit" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <ul className="stage-list">
              <li>Lead management</li>
              <li>Projects and opportunities</li>
              <li>Estimations</li>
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
