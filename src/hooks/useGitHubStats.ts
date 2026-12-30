import { useEffect, useState } from 'react';
import type { GitHubProfile, GitHubRepo } from '../types/portfolio';

export interface GitHubStatsState {
  status: 'loading' | 'success' | 'error';
  profile: GitHubProfile | null;
  repos: GitHubRepo[];
  topLanguages: { name: string; count: number }[];
  totalStars: number;
}

export function useGitHubStats(username: string): GitHubStatsState {
  const [state, setState] = useState<GitHubStatsState>({
    status: 'loading',
    profile: null,
    repos: [],
    topLanguages: [],
    totalStars: 0,
  });

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const [profileRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
            signal: controller.signal,
          }),
          fetch(
            `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100`,
            { signal: controller.signal },
          ),
        ]);

        if (!profileRes.ok || !reposRes.ok) {
          throw new Error('GitHub API unavailable');
        }

        const profileData = (await profileRes.json()) as GitHubProfile;
        const reposData = (await reposRes.json()) as GitHubRepo[];
        const ownRepos = reposData.filter((repo) => !repo.fork);

        const langCounts = new Map<string, number>();
        let totalStars = 0;

        for (const repo of ownRepos) {
          totalStars += repo.stargazers_count;
          if (repo.language) {
            langCounts.set(repo.language, (langCounts.get(repo.language) ?? 0) + 1);
          }
        }

        const topLanguages = Array.from(langCounts.entries())
          .map(([name, count]) => ({ name, count }))
          .sort((a, b) => b.count - a.count)
          .slice(0, 6);

        setState({
          status: 'success',
          profile: profileData,
          repos: ownRepos.slice(0, 6),
          topLanguages,
          totalStars,
        });
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
        setState({
          status: 'error',
          profile: null,
          repos: [],
          topLanguages: [],
          totalStars: 0,
        });
      }
    }

    load();
    return () => controller.abort();
  }, [username]);

  return state;
}
