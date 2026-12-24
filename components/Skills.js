import { skills } from "../lib/site";

export default function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-title">
      <div className="section-heading" data-reveal>
        <p className="eyebrow">Skills</p>
        <h2 id="skills-title">The stack behind the products.</h2>
        <p className="section-lead">Interfaces, application state, APIs, databases, and the tools used to ship products.</p>
      </div>
      <div className="skills-grid">
        {skills.map((group, index) => (
          <article className="skill-card" key={group.title} data-reveal style={{ "--delay": `${index * 80}ms` }}>
            <h3>{group.title}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
