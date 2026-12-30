import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronRight, ExternalLink, Github, X } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onOpenImage: (image: { src: string; alt: string }) => void;
}

function getStatusClass(status: ProjectItem['status']) {
  if (status.includes('Live') || status === 'Completed') return 'tag tag-live';
  if (status === 'In Progress') return 'tag tag-progress';
  return 'tag';
}

export default function ProjectModal({ project, onClose, onOpenImage }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-panel"
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <div className="project-meta-row" style={{ marginBottom: '0.55rem' }}>
                  <span className="tag">{project.category}</span>
                  <span className={getStatusClass(project.status)}>{project.status}</span>
                </div>
                <h3 id="project-modal-title" style={{ fontSize: '1.5rem' }}>
                  {project.name}
                </h3>
                <p className="project-subtitle">{project.subtitle}</p>
              </div>
              <button
                type="button"
                className="icon-link"
                aria-label="Close project details"
                onClick={onClose}
              >
                <X size={18} />
              </button>
            </div>

            {project.screenshots.length > 0 && (
              <div
                className={`modal-gallery${project.screenshots.every((s) => s.variant === 'phone') ? ' phones' : ''}`}
              >
                {project.screenshots.map((shot) => (
                  <img
                    key={shot.src}
                    src={shot.src}
                    alt={shot.alt}
                    onClick={() => onOpenImage({ src: shot.src, alt: shot.alt })}
                  />
                ))}
              </div>
            )}

            <div className="modal-section">
              <h4>Problem Statement</h4>
              <p style={{ fontSize: '0.93rem' }}>{project.problemStatement}</p>
            </div>

            <div className="modal-section">
              <h4>Overview</h4>
              <p style={{ fontSize: '0.93rem' }}>{project.description}</p>
            </div>

            <div className="modal-section">
              <h4>Key Features</h4>
              <ul className="modal-features">
                {project.features.map((feat) => (
                  <li key={feat}>
                    <Check size={15} aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="modal-section">
              <h4>My Contribution</h4>
              <p style={{ fontSize: '0.93rem' }}>{project.contribution}</p>
            </div>

            <div className="modal-section">
              <h4>Architecture Flow</h4>
              <div className="arch-flow">
                {project.architecture.map((node, index) => (
                  <span key={node} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                    <span className="arch-node">{node}</span>
                    {index < project.architecture.length - 1 && (
                      <span className="arch-sep" aria-hidden="true">
                        <ChevronRight size={13} />
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>

            {project.endpoints && project.endpoints.length > 0 && (
              <div className="modal-section">
                <h4>Representative Endpoints</h4>
                <div className="endpoint-preview">
                  {project.endpoints.map((ep) => (
                    <div className="endpoint-row" key={`${ep.method}-${ep.path}`}>
                      <span className={`http-method m-${ep.method}`}>{ep.method}</span>
                      <span className="endpoint-path">{ep.path}</span>
                      <span className="endpoint-desc">{ep.description}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="modal-section">
              <h4>Technology Stack</h4>
              <div className="tag-row">
                {project.stack.map((tech) => (
                  <span className="tag tag-accent" key={tech}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="project-actions" style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
              {project.liveUrl && (
                <a
                  className="btn btn-accent btn-sm"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Live Demo</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              )}
              {project.repoUrl ? (
                <a
                  className="btn btn-secondary btn-sm"
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={14} aria-hidden="true" />
                  <span>Source Code</span>
                </a>
              ) : (
                <span className="tag" title="Repository link can be added in src/data/portfolio.ts">
                  Repo link pending
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
