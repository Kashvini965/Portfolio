"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, Clock3, ExternalLink, Github, Search, Smartphone, X } from "lucide-react";
import { projects } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeading } from "@/components/ui/section-heading";

type Project = (typeof projects)[number];

const filters = ["All", ...Array.from(new Set(projects.map((project) => project.category)))];

function LiveDemoAction({ project, size = "md" }: { project: Project; size?: "sm" | "md" }) {
  const iconSize = size === "sm" ? 15 : 17;

  if (project.live) {
    return (
      <Button href={project.live} target="_blank" variant="secondary" size={size === "sm" ? "sm" : "md"}>
        <Smartphone size={iconSize} />
        View App
      </Button>
    );
  }

  return (
    <Button as="button" disabled variant="secondary" size={size === "sm" ? "sm" : "md"}>
      <Clock3 size={iconSize} />
      Demo pending
    </Button>
  );
}

function ProjectVisual({ project, index }: { project: Project; index: number }) {
  const Icon = project.icon;
  return (
    <div className="relative min-h-52 overflow-hidden rounded-lg border border-cornflower/20 bg-gradient-to-br from-white via-ice to-lavender/60 p-5 dark:from-white/10 dark:via-cornflower/10 dark:to-navy">
      <div className="absolute inset-0 opacity-70 [background-image:linear-gradient(rgba(122,167,255,.18)_1px,transparent_1px),linear-gradient(90deg,rgba(122,167,255,.14)_1px,transparent_1px)] [background-size:28px_28px]" />
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ repeat: Infinity, duration: 4.8 + index * 0.2 }}
        className="relative flex h-20 w-20 items-center justify-center rounded-lg bg-white/80 text-cornflower shadow-glow backdrop-blur dark:bg-white/10"
      >
        <Icon size={34} />
      </motion.div>
      <div className="relative mt-8 grid gap-2">
        <div className="h-2 w-4/5 rounded-full bg-cornflower/30" />
        <div className="h-2 w-2/3 rounded-full bg-sky/45" />
        <div className="h-2 w-1/2 rounded-full bg-lavender" />
      </div>
      <div className="absolute bottom-4 right-4 rounded-lg border border-cornflower/20 bg-white/75 px-3 py-2 font-button text-xs font-semibold text-cornflower backdrop-blur dark:bg-navy/60">
        {project.category}
      </div>
    </div>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const Icon = project.icon;
  const details = [
    ["Problem", project.problem],
    ["Solution", project.solution],
    ["Architecture", project.architecture],
    ["Challenges", project.challenges.join(", ")],
    ["Future Improvements", project.future.join(", ")]
  ];

  return (
    <motion.div
      className="fixed inset-0 z-[85] flex items-center justify-center bg-ink/35 p-4 backdrop-blur-md dark:bg-black/55"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.97 }}
        transition={{ duration: 0.28 }}
        className="glass-surface max-h-[88vh] w-full max-w-4xl overflow-y-auto rounded-lg p-5 sm:p-7"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-cornflower/12 text-cornflower">
              <Icon size={24} />
            </div>
            <h3 className="mt-5 font-display text-3xl font-bold text-ink dark:text-white">
              {project.title}
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-muted dark:text-slate-300">
              {project.description}
            </p>
          </div>
          <Button as="button" variant="icon" onClick={onClose} aria-label="Close project case study">
            <X size={18} />
          </Button>
        </div>

        <div className="mt-7 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-cornflower/20 bg-white/65 px-3 py-2 text-xs font-semibold text-muted dark:bg-white/10 dark:text-slate-200"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {details.map(([title, body]) => (
            <div key={title} className="rounded-lg border border-cornflower/15 bg-white/55 p-4 dark:bg-white/5">
              <h4 className="font-button text-xs font-semibold uppercase tracking-[0.18em] text-cornflower">
                {title}
              </h4>
              <p className="mt-3 text-sm leading-7 text-muted dark:text-slate-300">{body}</p>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <h4 className="font-button text-xs font-semibold uppercase tracking-[0.18em] text-cornflower">
            Key Features
          </h4>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {project.features.map((feature) => (
              <div key={feature} className="rounded-lg bg-cornflower/10 px-4 py-3 text-sm text-muted dark:text-slate-200">
                {feature}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button href={project.github} target="_blank" variant="secondary">
            <Github size={17} />
            GitHub
          </Button>
          <LiveDemoAction project={project} />
        </div>
      </motion.div>
    </motion.div>
  );
}

export function ProjectsSection() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<Project | null>(null);

  const filteredProjects = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesFilter = filter === "All" || project.category === filter;
      const matchesQuery =
        !normalized ||
        [project.title, project.category, project.description, ...project.tech]
          .join(" ")
          .toLowerCase()
          .includes(normalized);
      return matchesFilter && matchesQuery;
    });
  }, [filter, query]);

  return (
    <section id="projects" className="section-shell">
      <SectionHeading
        eyebrow="Projects"
        title="Case-study ready AI, data, vision, and hardware projects."
        description="Each project is framed for recruiters with a problem, solution, architecture, stack, key features, challenges, and future roadmap."
      />

      <div className="mb-8 grid gap-3 lg:grid-cols-[1fr_auto]">
        <label className="glass-surface flex min-h-12 items-center gap-3 rounded-lg px-4">
          <Search size={18} className="text-cornflower" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects or tech stack"
            className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted dark:text-white"
          />
        </label>
        <div className="glass-surface flex max-w-full gap-2 overflow-x-auto rounded-lg p-1">
          {filters.map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={cn(
                "min-h-10 min-w-max rounded-lg px-4 font-button text-xs font-semibold text-muted transition hover:bg-cornflower/10 dark:text-slate-300",
                filter === item && "bg-ink text-white shadow-glow dark:bg-white dark:text-ink"
              )}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-6">
        {filteredProjects.map((project, index) => {
          const Icon = project.icon;
          const wide = index % 3 === 0;
          return (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.55, delay: index * 0.05 }}
              className={cn("lg:col-span-3", wide && "lg:col-span-4")}
            >
              <GlassCard className="group h-full overflow-hidden p-4">
                <ProjectVisual project={project} index={index} />
                <div className="p-2 pt-5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-cornflower">
                    <Icon size={15} />
                    {project.category}
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold text-ink transition group-hover:text-cornflower dark:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-muted dark:text-slate-300">
                    {project.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg bg-cornflower/10 px-3 py-1.5 text-xs font-semibold text-muted dark:text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                      <Button as="button" variant="primary" size="sm" onClick={() => setSelected(project)}>
                      <BookOpen size={15} />
                      Case Study
                    </Button>
                    <Button href={project.github} target="_blank" variant="secondary" size="sm">
                      <Github size={15} />
                      GitHub
                    </Button>
                    <LiveDemoAction project={project} size="sm" />
                  </div>
                </div>
              </GlassCard>
            </motion.article>
          );
        })}
      </div>

      <AnimatePresence>
        {selected ? <ProjectModal project={selected} onClose={() => setSelected(null)} /> : null}
      </AnimatePresence>
    </section>
  );
}
