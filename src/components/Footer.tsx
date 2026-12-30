import { profile } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>
          © {new Date().getFullYear()} {profile.name} · {profile.role}
        </span>
        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#stats">Stats</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </footer>
  );
}
