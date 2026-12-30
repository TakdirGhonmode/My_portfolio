import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code2, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { completedProjects, currentProjects, profile, socialLinks } from '../data/portfolio';

export default function Hero() {
  const [resumeNotice, setResumeNotice] = useState('');

  const github = socialLinks.find((s) => s.platform === 'GitHub');
  const linkedin = socialLinks.find((s) => s.platform === 'LinkedIn');
  const leetcode = socialLinks.find((s) => s.platform === 'LeetCode');

  const handleResumeMissing = () => {
    setResumeNotice('Resume PDF not uploaded yet — place it at public/resume.pdf and set profile.resumeUrl.');
  };

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-grid">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-meta">
              <span className="hero-role">
                <span className="hero-dot" aria-hidden="true" />
                {profile.role}
              </span>
              <span className="hero-divider" aria-hidden="true">/</span>
              <span className="hero-location">
                <MapPin size={13} aria-hidden="true" />
                {profile.location}
              </span>
            </div>

            <h1>{profile.headline}</h1>

            <p className="hero-tagline">{profile.tagline}</p>

            <div className="hero-actions">
              <a className="btn btn-accent" href="#projects">
                <span>View Projects</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>

              {profile.resumeUrl ? (
                <>
                  <a
                    className="btn btn-secondary"
                    href={profile.resumeUrl}
                    download="Takdir_Ghonmode_Resume.pdf"
                  >
                    <Download size={16} aria-hidden="true" />
                    <span>Download Resume</span>
                  </a>
                </>
              ) : (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleResumeMissing}
                >
                  <Download size={16} aria-hidden="true" />
                  <span>Download Resume</span>
                </button>
              )}

              <a className="btn btn-ghost" href="#contact">
                <Mail size={16} aria-hidden="true" />
                <span>Contact</span>
              </a>
            </div>

            {resumeNotice && (
              <p className="hero-resume-note" role="status">
                {resumeNotice}
              </p>
            )}

            <div className="hero-links">
              {github && (
                <a href={github.url} target="_blank" rel="noopener noreferrer">
                  <Github size={16} aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              )}
              {linkedin && (
                <a href={linkedin.url} target="_blank" rel="noopener noreferrer">
                  <Linkedin size={16} aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              )}
              {leetcode && (
                <a href={leetcode.url} target="_blank" rel="noopener noreferrer">
                  <Code2 size={16} aria-hidden="true" />
                  <span>LeetCode</span>
                </a>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <figure className="hero-portrait-card">
              <div className="hero-portrait-frame">
                <img
                  src={profile.photoUrl}
                  alt={`Portrait of ${profile.name}`}
                  loading="eager"
                />
              </div>
              <figcaption className="hero-portrait-caption">
                <span>{profile.name}</span>
                <span>Java · Spring Boot</span>
              </figcaption>
            </figure>
          </motion.div>
        </div>

        <motion.div
          className="hero-facts"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.22 }}
        >
          <div className="fact-tile">
            <div className="fact-label">Education</div>
            <div className="fact-value">B.Tech CS (3rd Year)</div>
          </div>
          <div className="fact-tile">
            <div className="fact-label">Academic Score</div>
            <div className="fact-value">7.93 CGPA · 84.23% Dip.</div>
          </div>
          <div className="fact-tile">
            <div className="fact-label">Completed</div>
            <div className="fact-value">{completedProjects.length} Projects</div>
          </div>
          <div className="fact-tile">
            <div className="fact-label">In Progress</div>
            <div className="fact-value">{currentProjects.length} Intermediate</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
