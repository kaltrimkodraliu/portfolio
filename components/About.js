import { experience, person } from "../lib/site";

export default function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="section-heading" data-reveal>
        <p className="eyebrow">About</p>
        <h2 id="about-title">A frontend developer who ships complete products.</h2>
      </div>
      <div className="about-grid">
        <div className="about-copy" data-reveal>
          <p>
            I am a web developer with more than three years of hands-on experience, specialised in frontend
            development with React and TypeScript.
          </p>
          <p>
            I have built SaaS products, clinic-management software, reusable component libraries, and websites
            for businesses. I care about readable code, clean structure, and an experience that stays simple for the user.
          </p>
          <p className="about-education">Bachelor&apos;s Degree, University of Prishtina · 2019 — 2023</p>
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
              {item.summary ? <p className="timeline-summary">{item.summary}</p> : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
