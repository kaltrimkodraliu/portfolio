import { person } from "../lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <a className="logo" href="#home" aria-label={`${person.name}, back to top`}>
            <span className="logo-mark" aria-hidden="true">
              KK
            </span>
            <span className="logo-text">Kaltrim Kodraliu</span>
          </a>
          <p>
            {person.role} · {person.location}
          </p>
        </div>
        <div className="footer-contact">
          <a href={person.phoneHref}>{person.phoneDisplay}</a>
          <a href={`mailto:${person.email}`}>{person.email}</a>
        </div>
        <div className="footer-social">
          <a href={person.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={person.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </div>
      </div>
      <p className="footer-copy">
        © {new Date().getFullYear()} {person.name}
      </p>
    </footer>
  );
}
