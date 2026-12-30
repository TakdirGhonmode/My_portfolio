import { motion } from 'framer-motion';
import { Code2, ExternalLink, Github, GitFork, Star } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { profile, socialLinks } from '../data/portfolio';
import { useGitHubStats } from '../hooks/useGitHubStats';

export default function DeveloperStats() {
  const gh = useGitHubStats(profile.githubUsername);
  const githubLink = socialLinks.find((s) => s.platform === 'GitHub')?.url ?? '#';
  const leetcodeLink = socialLinks.find((s) => s.platform === 'LeetCode')?.url ?? '#';

  const maxLangCount = gh.topLanguages[0]?.count ?? 1;

  return (
    <motion.section
      id="stats"
      className="section"
      aria-labelledby="stats-heading"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45 }}
    >
      <div className="container">
        <SectionHeading
          id="stats-heading"
          eyebrow="06 / Stats"
          title="Developer Profiles"
        />

        <div className="stats-layout">
          {/* GitHub Live Card */}
          <div className="card stats-panel">
            <div className="stats-panel-head">
              <div className="stats-title-row">
                <span className="skill-icon" aria-hidden="true">
                  <Github size={16} />
                </span>
                <div>
                  <h3>GitHub · {profile.githubUsername}</h3>
                  <p className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    {gh.status === 'success'
                      ? 'Live public repository data'
                      : gh.status === 'loading'
                        ? 'Fetching from api.github.com...'
                        : 'Live API temporarily unavailable'}
                  </p>
                </div>
              </div>

              <a
                className="btn btn-secondary btn-sm"
                href={githubLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Open GitHub</span>
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            </div>

            {gh.status === 'loading' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div className="stats-metrics">
                  {[1, 2, 3].map((n) => (
                    <div className="metric-box" key={n}>
                      <div className="skeleton-line" style={{ width: '50%', marginBottom: '0.4rem' }} />
                      <div className="skeleton-line" style={{ width: '75%', height: '10px' }} />
                    </div>
                  ))}
                </div>
                <div className="skeleton-line" style={{ width: '100%', height: '64px' }} />
              </div>
            )}

            {gh.status === 'success' && gh.profile && (
              <>
                <div className="stats-metrics">
                  <div className="metric-box">
                    <div className="metric-value">{gh.profile.public_repos}</div>
                    <div className="metric-label">Public Repositories</div>
                  </div>
                  <div className="metric-box">
                    <div className="metric-value">{gh.totalStars}</div>
                    <div className="metric-label">Stars (Owned Repos)</div>
                  </div>
                  <div className="metric-box">
                    <div className="metric-value">{gh.profile.followers}</div>
                    <div className="metric-label">Followers</div>
                  </div>
                </div>

                {gh.topLanguages.length > 0 && (
                  <div>
                    <h4
                      className="mono"
                      style={{
                        fontSize: '0.72rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                        color: 'var(--text-muted)',
                        marginBottom: '0.65rem',
                      }}
                    >
                      Repository Languages
                    </h4>
                    <div className="lang-bars">
                      {gh.topLanguages.map((lang) => (
                        <div className="lang-row" key={lang.name}>
                          <span style={{ color: 'var(--text)' }}>{lang.name}</span>
                          <div className="lang-track">
                            <div
                              className="lang-fill"
                              style={{ width: `${Math.max(10, (lang.count / maxLangCount) * 100)}%` }}
                            />
                          </div>
                          <span style={{ color: 'var(--text-muted)', textAlign: 'right' }}>
                            {lang.count}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {gh.repos.length > 0 && (
                  <div>
                    <h4
                      className="mono"
                      style={{
                        fontSize: '0.72rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                        color: 'var(--text-muted)',
                        marginBottom: '0.65rem',
                      }}
                    >
                      Recently Updated Public Repositories
                    </h4>
                    <div className="repos-list">
                      {gh.repos.map((repo) => (
                        <a
                          key={repo.id}
                          className="repo-card"
                          href={repo.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span className="repo-name">
                            <span>{repo.name}</span>
                            <ExternalLink size={12} aria-hidden="true" style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                          </span>
                          {repo.description && <p className="repo-desc">{repo.description}</p>}
                          <div className="repo-foot">
                            {repo.language && <span>{repo.language}</span>}
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                              <Star size={11} aria-hidden="true" />
                              {repo.stargazers_count}
                            </span>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                              <GitFork size={11} aria-hidden="true" />
                              {repo.forks_count}
                            </span>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}

            {gh.status === 'error' && (
              <div className="stats-note">
                Could not reach the GitHub API right now (rate limit or offline environment). No placeholder numbers are shown — visit{' '}
                <a
                  href={githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--accent)', textDecoration: 'underline' }}
                >
                  github.com/{profile.githubUsername}
                </a>{' '}
                to view live repositories and contribution history.
              </div>
            )}
          </div>

          {/* LeetCode Honest Profile Card */}
          <div className="card stats-panel">
            <div className="stats-title-row">
              <span className="skill-icon" aria-hidden="true">
                <Code2 size={16} />
              </span>
              <div>
                <h3>LeetCode · {profile.leetcodeUsername}</h3>
                <p className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  Problem-solving practice in Java
                </p>
              </div>
            </div>

            <p style={{ fontSize: '0.9rem' }}>
              Practising DSA in Java — Arrays, Binary Search, Two Pointers, Sliding Window, Stacks &amp; Trees.
            </p>

            <div className="stats-note">
              Live solve counts are not shown without a backend proxy.
            </div>

            <div>
              <a
                className="btn btn-accent btn-sm"
                href={leetcodeLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>View LeetCode Profile</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
