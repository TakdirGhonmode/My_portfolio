import { motion } from 'framer-motion';
import { Award, ExternalLink, FileText } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { certificates } from '../data/portfolio';

export default function Certifications() {
  return (
    <motion.section
      id="certifications"
      className="section"
      aria-labelledby="certs-heading"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45 }}
    >
      <div className="container">
        <SectionHeading
          id="certs-heading"
          eyebrow="07 / Credentials"
          title="Certifications"
        />

        {certificates.length === 0 ? (
          <div className="card certs-empty">
            <div className="certs-empty-left">
              <span className="skill-icon" aria-hidden="true" style={{ flexShrink: 0 }}>
                <Award size={16} />
              </span>
              <div>
                <h3 style={{ fontSize: '1.02rem', marginBottom: '0.3rem' }}>
                  No certificate files added yet
                </h3>
                <p style={{ fontSize: '0.9rem' }}>
                  Place your real certificate PDFs or images inside{' '}
                  <code className="mono" style={{ color: 'var(--accent)', fontSize: '0.82rem' }}>
                    public/certificates/
                  </code>{' '}
                  and add entries to{' '}
                  <code className="mono" style={{ fontSize: '0.82rem' }}>
                    certificates
                  </code>{' '}
                  in{' '}
                  <code className="mono" style={{ fontSize: '0.82rem' }}>
                    src/data/portfolio.ts
                  </code>
                  .
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div
            className="certs-grid"
            style={{
              gridTemplateColumns:
                certificates.length === 2 ? 'repeat(2, minmax(0, 1fr))' : undefined,
            }}
          >
            {certificates.map((cert) => (
              <article key={cert.id} className="card card-interactive cert-card">
                <div
                  className="cert-thumb"
                  style={{
                    flexDirection: 'column',
                    gap: '0.5rem',
                    padding: '1.25rem',
                    textAlign: 'center',
                    alignContent: 'center',
                  }}
                >
                  {cert.type === 'image' ? (
                    <img
                      src={cert.fileUrl}
                      alt={cert.title}
                      loading="lazy"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  ) : (
                    <>
                      <span className="skill-icon" aria-hidden="true">
                        <FileText size={18} />
                      </span>
                      <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                        Verified PDF Certificate
                      </span>
                    </>
                  )}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <div className="tag-row">
                    {cert.category && <span className="tag tag-accent">{cert.category}</span>}
                    <span className="tag">{cert.issuer}</span>
                  </div>
                  <h3 style={{ marginTop: '0.2rem' }}>{cert.title}</h3>
                  <p className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                    {cert.date ? `Issued: ${cert.date}` : ''}
                    {cert.credentialId ? ` · ID: ${cert.credentialId}` : ''}
                  </p>
                </div>

                <div style={{ marginTop: 'auto', paddingTop: '0.35rem' }}>
                  <a
                    className="btn btn-secondary btn-sm"
                    href={cert.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>View Certificate (PDF)</span>
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </motion.section>
  );
}
