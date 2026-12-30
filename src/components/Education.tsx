import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { educationTimeline } from '../data/portfolio';

export default function Education() {
  return (
    <motion.section
      id="education"
      className="section"
      aria-labelledby="education-heading"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45 }}
    >
      <div className="container">
        <SectionHeading
          id="education-heading"
          eyebrow="02 / Education"
          title="Education"
        />

        <div className="edu-timeline">
          {educationTimeline.map((item, idx) => (
            <motion.article
              key={item.id}
              className="card card-interactive edu-item"
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
            >
              <span className="edu-marker" aria-hidden="true" />
              <div className="edu-top">
                <div>
                  <h3>{item.degree}</h3>
                  <p className="edu-meta">
                    <GraduationCap
                      size={13}
                      aria-hidden="true"
                      style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px' }}
                    />
                    {item.field} · {item.status}
                  </p>
                </div>
                <span className="edu-score">
                  {item.scoreLabel}: {item.scoreValue}
                </span>
              </div>

              <ul className="edu-list">
                {item.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
