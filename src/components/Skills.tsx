import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Code2, Database, Layers, Layout, Server, Wrench } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { skillGroups } from '../data/portfolio';
import type { SkillCategoryId } from '../types/portfolio';

const categoryIcons: Record<SkillCategoryId, typeof Server> = {
  Programming: Code2,
  Backend: Server,
  Database: Database,
  Frontend: Layout,
  Tools: Wrench,
  Concepts: Layers,
};

type FilterValue = 'All' | SkillCategoryId;
const filterOptions: FilterValue[] = ['All', ...skillGroups.map((g) => g.category)];

export default function Skills() {
  const [selected, setSelected] = useState<FilterValue>('All');

  const visibleGroups =
    selected === 'All'
      ? skillGroups
      : skillGroups.filter((group) => group.category === selected);

  return (
    <motion.section
      id="skills"
      className="section"
      aria-labelledby="skills-heading"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45 }}
    >
      <div className="container">
        <SectionHeading
          id="skills-heading"
          eyebrow="03 / Skills"
          title="Technical Skills"
        />

        <div className="filter-bar" role="tablist" aria-label="Filter skill categories">
          {filterOptions.map((option) => {
            const isActive = selected === option;
            return (
              <button
                key={option}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`filter-tab${isActive ? ' active' : ''}`}
                onClick={() => setSelected(option)}
              >
                {isActive && (
                  <motion.span
                    layoutId="skills-filter-pill"
                    className="filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
                {option}
              </button>
            );
          })}
        </div>

        <div className="skills-grid">
          {visibleGroups.map((group) => {
            const Icon = categoryIcons[group.category];
            return (
              <motion.article
                key={group.category}
                layout
                className="card card-interactive skill-card"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
              >
                <div className="skill-card-head">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <span className="skill-icon" aria-hidden="true">
                      <Icon size={17} />
                    </span>
                    <h3>{group.category}</h3>
                  </div>
                  <span className="skill-count">{group.items.length} skills</span>
                </div>
                <p className="skill-summary">{group.summary}</p>
                <ul className="skill-list" aria-label={`${group.category} skills`}>
                  {group.items.map((item) => (
                    <li className="skill-item" key={item}>
                      <Check size={14} aria-hidden="true" className="skill-item-icon" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}
