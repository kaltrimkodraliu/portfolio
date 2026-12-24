import { experience, person } from "../lib/site";

export default function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="section-heading" data-reveal>
        <p className="eyebrow">About</p>
        <h2 id="about-title">Complete products, from the interface to deployment.</h2>
      </div>
      <div className="about-grid">
        <div className="about-copy" data-reveal>
          <p>
            I am a frontend and full-stack developer with more than three years of experience building products from
            the interface through APIs, data, and deployment.
          </p>
          <p>
            I have worked on SaaS products, clinic-management software, ordering platforms, and business
            applications. I care about readable code, clean structure, and an experience that stays simple for the user.
          </p>
          <p className="about-education">Bachelor&apos;s degree, University of Prishtina · 2019 — 2023</p>
          <a className="text-link" href={person.cv} download="Kaltrim_Kodraliu_CV.pdf">
            Download CV
          </a>
        </div>
        <ol className="timeline" data-reveal>
          {experience.map((item) => (
            <li key={`${item.place}-${item.period}`}>
              <p className="timeline-period">{item.period}</p>
              <h3>{item.title}</h3>
              <p>{item.place}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
