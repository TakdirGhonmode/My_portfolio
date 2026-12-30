import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronRight, ExternalLink, Github, Server } from 'lucide-react';
import SectionHeading from './SectionHeading';
import ProjectModal from './ProjectModal';
import { completedProjects, currentProjects, featuredUpcoming } from '../data/portfolio';
import type { ProjectItem } from '../types/portfolio';

interface ProjectsProps {
  onOpenImage: (image: { src: string; alt: string }) => void;
}

function getStatusClass(status: ProjectItem['status']) {
  if (status.includes('Live') || status === 'Completed') return 'tag tag-live';
  if (status === 'In Progress') return 'tag tag-progress';
  return 'tag tag-accent';
}

function ProjectVisual({
  project,
  onOpenImage,
}: {
  project: ProjectItem;
  onOpenImage: (image: { src: string; alt: string }) => void;
}) {
  if (project.screenshots.length > 0 && project.screenshots.every((s) => s.variant === 'phone')) {
    return (
      <div className="phone-gallery">
        {project.screenshots.map((shot) => (
          <div
            key={shot.src}
            className="phone-shot"
            onClick={() => onOpenImage({ src: shot.src, alt: shot.alt })}
          >
            <img src={shot.src} alt={shot.alt} loading="lazy" />
          </div>
        ))}
      </div>
    );
  }

  if (project.screenshots.length > 0) {
    const shot = project.screenshots[0];
    return (
      <div
        className="project-media-wrap"
        onClick={() => onOpenImage({ src: shot.src, alt: shot.alt })}
      >
        <img src={shot.src} alt={shot.alt} loading="lazy" />
      </div>
    );
  }

  return (
    <div className="arch-preview" aria-label={`${project.name} architecture`}>
      <div className="arch-preview-label">
        <span>Backend API</span>
        <Server size={13} aria-hidden="true" />
      </div>
      <div className="arch-flow">
        {project.architecture.map((node, i) => (
          <span key={node} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            <span className="arch-node">{node}</span>
            {i < project.architecture.length - 1 && (
              <span className="arch-sep" aria-hidden="true">
                <ChevronRight size={13} />
              </span>
            )}
          </span>
        ))}
      </div>
      {project.endpoints && project.endpoints.length > 0 && (
        <div className="endpoint-preview">
          {project.endpoints.map((ep) => (
            <div className="endpoint-row" key={`${ep.method}-${ep.path}`}>
              <span className={`http-method m-${ep.method}`}>{ep.method}</span>
              <span className="endpoint-path">{ep.path}</span>
              <span className="endpoint-desc">{ep.description}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ProjectCard({
  project,
  onSelect,
  onOpenImage,
}: {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  onOpenImage: (image: { src: string; alt: string }) => void;
}) {
  return (
    <article className="card card-interactive project-card">
      <ProjectVisual project={project} onOpenImage={onOpenImage} />

      <div className="project-card-body">
        <div className="project-meta-row">
          <span className="tag">{project.category}</span>
          <span className={getStatusClass(project.status)}>
            <span className="status-indicator" aria-hidden="true" />
            {project.status}
          </span>
        </div>

        <div>
          <h3>{project.name}</h3>
          <p className="project-subtitle">{project.subtitle}</p>
        </div>

        <p className="project-desc">{project.description}</p>

        <div className="tag-row">
          {project.stack.map((tech) => (
            <span className="tag" key={tech}>
              {tech}
            </span>
          ))}
        </div>

        <div className="project-actions">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onSelect(project)}
          >
            <span>Details</span>
            <ArrowRight size={14} aria-hidden="true" />
          </button>

          {project.liveUrl && (
            <a
              className="btn btn-accent btn-sm"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Live</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          )}

          {project.repoUrl && (
            <a
              className="btn btn-ghost btn-sm"
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={14} aria-hidden="true" />
              <span>GitHub</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects({ onOpenImage }: ProjectsProps) {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  return (
    <motion.section
      id="projects"
      className="section"
      aria-labelledby="projects-heading"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.45 }}
    >
      <div className="container">
        <SectionHeading id="projects-heading" eyebrow="04 / Projects" title="Projects" />

        {/* Completed */}
        <div className="project-group">
          <div className="project-group-head">
            <h3>Completed</h3>
            <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--success)' }}>
              {completedProjects.length} built
            </span>
          </div>
          <div className="projects-grid-2">
            {completedProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={setActiveProject}
                onOpenImage={onOpenImage}
              />
            ))}
          </div>
        </div>

        {/* In Progress — Intermediate */}
        <div className="project-group">
          <div className="project-group-head">
            <h3>In Progress · Intermediate</h3>
            <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--amber)' }}>
              {currentProjects.length} active
            </span>
          </div>
          <div className="projects-grid-2">
            {currentProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={setActiveProject}
                onOpenImage={onOpenImage}
              />
            ))}
          </div>
        </div>

        {/* Featured Upcoming */}
        <div className="project-group" style={{ marginBottom: 0 }}>
          <div className="project-group-head">
            <h3>Featured · Upcoming</h3>
            <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--accent)' }}>
              {featuredUpcoming.length} planned
            </span>
          </div>
          <div className="projects-grid-2">
            {featuredUpcoming.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={setActiveProject}
                onOpenImage={onOpenImage}
              />
            ))}
          </div>
        </div>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onOpenImage={onOpenImage}
      />
    </motion.section>
  );
}
