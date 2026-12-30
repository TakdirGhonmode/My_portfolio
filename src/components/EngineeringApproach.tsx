import { motion } from 'framer-motion';
import { Code2, Cpu, Database, Route, Server, Shield } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { engineeringApproach } from '../data/portfolio';
import type { EngineeringPillar } from '../types/portfolio';

const pillarIcons: Record<EngineeringPillar['icon'], typeof Server> = {
  server: Server,
  route: Route,
  database: Database,
  shield: Shield,
  cpu: Cpu,
  code: Code2,
};

export default function EngineeringApproach() {
  return (
    <motion.section
      id="approach"
      className="section"
      aria-labelledby="approach-heading"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45 }}
    >
      <div className="container">
        <SectionHeading
          id="approach-heading"
          eyebrow="05 / Approach"
          title="Engineering Approach"
        />

        <div className="approach-grid">
          {engineeringApproach.map((pillar, idx) => {
            const Icon = pillarIcons[pillar.icon];
            return (
              <motion.article
                key={pillar.id}
                className="card card-interactive approach-card"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <span className="skill-icon" aria-hidden="true">
                    <Icon size={16} />
                  </span>
                  <h3>{pillar.title}</h3>
                </div>
                <p>{pillar.description}</p>
                <div className="approach-example">
                  <strong>Applied in {pillar.exampleProject}</strong>
                  <span>{pillar.exampleDetail}</span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}
