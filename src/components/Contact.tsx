import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Download, ExternalLink, Github, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { profile, socialLinks } from '../data/portfolio';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const github = socialLinks.find((s) => s.platform === 'GitHub');
  const linkedin = socialLinks.find((s) => s.platform === 'LinkedIn');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setFeedback('');

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMsg = message.trim();

    if (!cleanName) {
      setError('Please enter your name.');
      return;
    }

    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (cleanMsg.length < 10) {
      setError('Please include a brief message (at least 10 characters).');
      return;
    }

    const subject = encodeURIComponent(`Portfolio inquiry from ${cleanName}`);
    const body = encodeURIComponent(
      `Hi ${profile.name},\n\n${cleanMsg}\n\nRegards,\n${cleanName}${cleanEmail ? `\n${cleanEmail}` : ''}`,
    );

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setFeedback(
      `Your email app should open with a drafted message to ${profile.email}. Note: no server-side form backend is connected.`,
    );
  };

  const handleCopyDraft = async () => {
    setError('');
    setFeedback('');
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMsg = message.trim();

    if (!cleanName || cleanMsg.length < 10) {
      setError('Enter your name and a message (at least 10 characters) before copying.');
      return;
    }

    const draft = `To: ${profile.email}\nSubject: Portfolio inquiry from ${cleanName}\n\nHi ${profile.name},\n\n${cleanMsg}\n\nRegards,\n${cleanName}${cleanEmail ? `\n${cleanEmail}` : ''}`;

    try {
      await navigator.clipboard.writeText(draft);
      setFeedback('Message draft copied to clipboard.');
    } catch {
      setError('Could not access clipboard. Use the Open Email Draft button instead.');
    }
  };

  return (
    <motion.section
      id="contact"
      className="section"
      aria-labelledby="contact-heading"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45 }}
    >
      <div className="container">
        <SectionHeading
          id="contact-heading"
          eyebrow="08 / Contact"
          title="Contact"
        />

        <div className="contact-grid">
          <div className="card contact-info-card">
            <div>
              <h3>Direct Channels</h3>
              <p style={{ fontSize: '0.92rem', marginTop: '0.4rem' }}>
                Reach out directly via email, GitHub, or LinkedIn.
              </p>
            </div>

            <div className="contact-channel-list">
              <div className="contact-channel">
                <a href={`mailto:${profile.email}`} className="contact-channel-left" style={{ flex: 1 }}>
                  <Mail size={16} aria-hidden="true" style={{ color: 'var(--accent)', flexShrink: 0 }} />
                  <div style={{ minWidth: 0 }}>
                    <div className="contact-channel-label">Email</div>
                    <div className="contact-channel-val">{profile.email}</div>
                  </div>
                </a>
                <button
                  type="button"
                  className="icon-link"
                  aria-label="Copy email address"
                  onClick={handleCopyEmail}
                >
                  {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>

              {github && (
                <a
                  className="contact-channel"
                  href={github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="contact-channel-left">
                    <Github size={16} aria-hidden="true" style={{ color: 'var(--accent)', flexShrink: 0 }} />
                    <div>
                      <div className="contact-channel-label">GitHub</div>
                      <div className="contact-channel-val">{github.handle}</div>
                    </div>
                  </span>
                  <ExternalLink size={14} aria-hidden="true" style={{ color: 'var(--text-muted)' }} />
                </a>
              )}

              {linkedin && (
                <a
                  className="contact-channel"
                  href={linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="contact-channel-left">
                    <Linkedin size={16} aria-hidden="true" style={{ color: 'var(--accent)', flexShrink: 0 }} />
                    <div>
                      <div className="contact-channel-label">LinkedIn</div>
                      <div className="contact-channel-val">{profile.name}</div>
                    </div>
                  </span>
                  <ExternalLink size={14} aria-hidden="true" style={{ color: 'var(--text-muted)' }} />
                </a>
              )}

              <div className="contact-channel">
                <span className="contact-channel-left">
                  <MapPin size={16} aria-hidden="true" style={{ color: 'var(--accent)', flexShrink: 0 }} />
                  <div>
                    <div className="contact-channel-label">Location</div>
                    <div className="contact-channel-val">{profile.location}</div>
                  </div>
                </span>
              </div>

              {profile.resumeUrl && (
                <a
                  className="contact-channel"
                  href={profile.resumeUrl}
                  download="Takdir_Ghonmode_Resume.pdf"
                >
                  <span className="contact-channel-left">
                    <Download size={16} aria-hidden="true" style={{ color: 'var(--accent)', flexShrink: 0 }} />
                    <div>
                      <div className="contact-channel-label">Resume</div>
                      <div className="contact-channel-val">Download PDF</div>
                    </div>
                  </span>
                  <ExternalLink size={14} aria-hidden="true" style={{ color: 'var(--text-muted)' }} />
                </a>
              )}
            </div>
          </div>

          <div className="card contact-form-card">
            <h3 style={{ marginBottom: '0.35rem' }}>Send a Message</h3>
            <p className="form-hint" style={{ marginBottom: '1.1rem' }}>
              Opens your email app (<code className="mono">mailto:</code>) or copies the draft.
            </p>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row-2">
                <div className="field">
                  <label htmlFor="contact-name">Name *</label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="contact-email">Email (optional)</label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="contact-message">Message *</label>
                <textarea
                  id="contact-message"
                  placeholder="Share details about the opportunity, project, or question..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              {error && (
                <p className="form-error" role="alert">
                  {error}
                </p>
              )}

              {feedback && (
                <div className="form-success" role="status">
                  <Check size={16} aria-hidden="true" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>{feedback}</span>
                </div>
              )}

              <div className="form-actions">
                <button type="submit" className="btn btn-accent">
                  <Send size={15} aria-hidden="true" />
                  <span>Open Email Draft</span>
                </button>
                <button type="button" className="btn btn-secondary" onClick={handleCopyDraft}>
                  <Copy size={15} aria-hidden="true" />
                  <span>Copy Draft</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
