"use client";

import { useEffect, useMemo, useState } from "react";

type GithubUser = {
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
  name: string | null;
};

export type GithubRepo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  topics?: string[];
};

type GithubState = {
  user: GithubUser | null;
  repos: GithubRepo[];
  loading: boolean;
  error: string | null;
};

const fallbackRepos: GithubRepo[] = [
  {
    id: 1,
    name: "Smart-Neuro-Adaptive-Learning-System",
    html_url: "https://github.com/Kashvini965",
    description: "Adaptive AI learning platform concept with ML-driven personalization.",
    language: "Python",
    stargazers_count: 0,
    forks_count: 0,
    updated_at: new Date().toISOString()
  },
  {
    id: 2,
    name: "Shield-AI",
    html_url: "https://github.com/Kashvini965",
    description: "Safe chat browser protection extension for risk-aware AI interactions.",
    language: "JavaScript",
    stargazers_count: 0,
    forks_count: 0,
    updated_at: new Date().toISOString()
  },
  {
    id: 3,
    name: "Indian-Sign-Language-Translator",
    html_url: "https://github.com/Kashvini965",
    description: "Computer vision pipeline for Indian Sign Language gesture recognition.",
    language: "Python",
    stargazers_count: 0,
    forks_count: 0,
    updated_at: new Date().toISOString()
  }
];

export function useGithub(username: string) {
  const [state, setState] = useState<GithubState>({
    user: null,
    repos: [],
    loading: true,
    error: null
  });

  useEffect(() => {
    const controller = new AbortController();

    async function loadGithub() {
      try {
        const [userResponse, reposResponse] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`, { signal: controller.signal }),
          fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=12`, {
            signal: controller.signal
          })
        ]);

        if (!userResponse.ok || !reposResponse.ok) {
          throw new Error("GitHub API limit reached or unavailable.");
        }

        const user = (await userResponse.json()) as GithubUser;
        const repos = (await reposResponse.json()) as GithubRepo[];
        setState({ user, repos, loading: false, error: null });
      } catch (error) {
        if (controller.signal.aborted) return;
        setState({
          user: null,
          repos: fallbackRepos,
          loading: false,
          error: error instanceof Error ? error.message : "Unable to load GitHub data."
        });
      }
    }

    loadGithub();
    return () => controller.abort();
  }, [username]);

  const languages = useMemo(() => {
    const counts = state.repos.reduce<Record<string, number>>((acc, repo) => {
      if (!repo.language) return acc;
      acc[repo.language] = (acc[repo.language] ?? 0) + 1;
      return acc;
    }, {});

    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .map(([language, count]) => ({ language, count }));
  }, [state.repos]);

  return { ...state, languages };
}
