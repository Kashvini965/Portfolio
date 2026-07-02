"use client";

import { motion } from "framer-motion";
import { CalendarClock, Code2, GitFork, Github, Star, Users } from "lucide-react";
import { personal } from "@/data/portfolio";
import { formatNumber } from "@/lib/utils";
import { useGithub } from "@/hooks/use-github";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeading } from "@/components/ui/section-heading";

export function GithubSection() {
  const { user, repos, languages, loading, error } = useGithub(personal.githubUser);
  const totalStars = repos.reduce((sum, repo) => sum + repo.stargazers_count, 0);
  const totalForks = repos.reduce((sum, repo) => sum + repo.forks_count, 0);

  const stats = [
    { label: "Repositories", value: loading ? "..." : formatNumber(user?.public_repos ?? repos.length), icon: Code2 },
    { label: "Followers", value: loading ? "..." : formatNumber(user?.followers), icon: Users },
    { label: "Stars", value: loading ? "..." : formatNumber(totalStars), icon: Star },
    { label: "Forks", value: loading ? "..." : formatNumber(totalForks), icon: GitFork }
  ];

  return (
    <section id="github" className="section-shell">
      <SectionHeading
        eyebrow="GitHub"
        title="Live repository activity and language signal."
        description="This section fetches from Kashvini's GitHub profile and gracefully falls back to curated project cards if the API is unavailable."
      />

      {error ? (
        <div className="mx-auto mb-6 max-w-3xl rounded-lg border border-cornflower/20 bg-white/60 px-4 py-3 text-center text-sm text-muted backdrop-blur dark:bg-white/10 dark:text-slate-300">
          Showing fallback GitHub data because live API data is currently unavailable.
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <GlassCard className="p-5">
                <div className="flex items-center justify-between">
                  <Icon size={22} className="text-cornflower" />
                  <Github size={18} className="text-muted dark:text-slate-400" />
                </div>
                <p className="mt-5 font-display text-4xl font-bold gradient-text">{stat.value}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-muted dark:text-slate-300">
                  {stat.label}
                </p>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[.9fr_1.1fr]">
        <GlassCard className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-2xl font-bold text-ink dark:text-white">
                Language Distribution
              </h3>
              <p className="mt-2 text-sm text-muted dark:text-slate-300">
                Based on recently updated public repositories.
              </p>
            </div>
            <Button href={personal.github} target="_blank" variant="secondary" size="sm">
              <Github size={15} />
              Profile
            </Button>
          </div>
          <div className="mt-6 grid gap-4">
            {(languages.length ? languages : [{ language: "Python", count: 2 }, { language: "JavaScript", count: 1 }]).map(
              (item, index) => (
                <div key={item.language}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-ink dark:text-white">{item.language}</span>
                    <span className="text-muted dark:text-slate-300">{item.count} repos</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-lg bg-cornflower/10">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{
                        width: `${Math.max(20, (item.count / Math.max(1, repos.length)) * 100)}%`
                      }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: index * 0.08 }}
                      className="h-full rounded-lg bg-gradient-to-r from-sky to-cornflower"
                    />
                  </div>
                </div>
              )
            )}
          </div>
        </GlassCard>

        <GlassCard className="overflow-hidden p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-2xl font-bold text-ink dark:text-white">
                Contribution Graph
              </h3>
              <p className="mt-2 text-sm text-muted dark:text-slate-300">
                Public contribution activity for @{personal.githubUser}.
              </p>
            </div>
            <CalendarClock className="text-cornflower" size={24} />
          </div>
          <div className="mt-6 overflow-hidden rounded-lg border border-cornflower/15 bg-white p-3 dark:bg-white/5">
            <img
              src={`https://ghchart.rshah.org/7AA7FF/${personal.githubUser}`}
              alt={`GitHub contribution graph for ${personal.githubUser}`}
              className="h-auto w-full min-w-[560px] max-w-none"
              loading="lazy"
            />
          </div>
        </GlassCard>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {repos.slice(0, 6).map((repo, index) => (
          <motion.a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
          >
            <GlassCard className="h-full p-5">
              <div className="flex items-start justify-between gap-4">
                <Github size={22} className="text-cornflower" />
                <span className="rounded-lg bg-cornflower/10 px-3 py-1.5 text-xs font-semibold text-cornflower">
                  {repo.language ?? "Repo"}
                </span>
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-ink dark:text-white">{repo.name}</h3>
              <p className="mt-3 min-h-16 text-sm leading-7 text-muted dark:text-slate-300">
                {repo.description ?? "A public repository from Kashvini's GitHub profile."}
              </p>
              <div className="mt-5 flex items-center gap-4 text-xs font-semibold text-muted dark:text-slate-300">
                <span className="inline-flex items-center gap-1">
                  <Star size={14} />
                  {repo.stargazers_count}
                </span>
                <span className="inline-flex items-center gap-1">
                  <GitFork size={14} />
                  {repo.forks_count}
                </span>
              </div>
            </GlassCard>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
