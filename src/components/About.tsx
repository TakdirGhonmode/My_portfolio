import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { profile } from '../data/portfolio';

export default function About() {
  return (
    <motion.section
      id="about"
      className="section"
      aria-labelledby="about-heading"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45 }}
    >
      <div className="container">
        <SectionHeading id="about-heading" eyebrow="01 / About" title="About Me" />

        <div className="about-grid">
          <div className="about-prose">
            <p>{profile.about.intro}</p>
            <p>
              {profile.about.educationSummary} {profile.about.problemSolvingApproach}
            </p>
            <p>{profile.about.careerGoal}</p>
          </div>

          <aside className="card about-sidebar" aria-label="Key details">
            <div className="about-kv">
              <div className="about-kv-row">
                <span className="about-kv-label">Location</span>
                <span className="about-kv-value">{profile.location}</span>
              </div>
              <div className="about-kv-row">
                <span className="about-kv-label">Email</span>
                <a className="about-kv-value" href={`mailto:${profile.email}`} style={{ color: 'var(--accent)' }}>
                  {profile.email}
                </a>
              </div>
            </div>

            <div className="interests-block">
              <h4>Focus Areas</h4>
              <div className="tag-row">
                {profile.careerInterests.map((interest) => (
                  <span className="tag" key={interest}>
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </motion.section>
  );
}
